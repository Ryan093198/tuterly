"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

// A silent looping clip that actually plays inside in-app browsers.
//
// TikTok's and Instagram's in-app browsers (and iOS Low Power Mode) refuse to
// autoplay any video, muted or not, until the visitor has touched the page, so
// a plain <video autoPlay muted> stays frozen on its poster. Most tuterly.app
// visitors arrive that way. So:
// - set muted / playsinline as properties AND attributes, then call play();
// - if the browser refuses, the first tap or key press anywhere on the page
//   starts the clips on screen (play() is allowed inside that gesture); the
//   rest start when scrolled to;
// - a tap on a frozen clip itself starts it without following its link.
// Never fullscreen: some iPhone in-app browsers can't play video inside the
// page at all, so any play() opens the fullscreen player. On iPhone in-app
// browsers (no "Safari" in the user agent) we don't try, and if any browser
// opens a clip fullscreen we close it at once and leave every clip on its poster.

// In-app browsers (TikTok, Instagram, Facebook, on iPhone and Android) get an animated WebP of the same clip
// instead of the video (public/global/<name>.webp, made from the same master): an image always plays, needs no
// tap and can never open the fullscreen player. Normal browsers keep the sharper video.
function inAppBrowser() {
  const ua = navigator.userAgent || "";
  return /musical_ly|BytedanceWebview|TikTok|trill|Instagram|FBAN|FBAV|FB_IAB/i.test(ua) || iosInApp();
}

const blocked = new Set(); // clips the browser refused to start
const onScreen = new WeakMap(); // clip -> currently visible?
let listening = false;
let noInline = false; // set once a browser shows it would play fullscreen

const EVENTS = ["click", "keydown"]; // real taps only: a scroll's touchend must not start anything

function stopAll() {
  noInline = true;
  blocked.clear();
  for (const ev of EVENTS) document.removeEventListener(ev, playAll, { capture: true });
}

// iPhone/iPad in-app browsers (TikTok, Instagram, Facebook): WKWebView without the "Safari" token
function iosInApp() {
  const ua = navigator.userAgent || "";
  return /iPhone|iPad|iPod/.test(ua) && !/Safari\//.test(ua);
}

function playAll() {
  if (noInline) return;
  for (const v of blocked) {
    if (!onScreen.get(v)) continue; // only what's on screen; the rest start on a later tap or by scrolling
    if (noInline) return;
    const p = v.play();
    if (p && p.then) {
      p.then(() => blocked.delete(v)).catch(() => {});
    }
  }
}

function listen() {
  if (listening) return;
  listening = true;
  for (const ev of EVENTS) {
    document.addEventListener(ev, playAll, { capture: true, passive: true });
  }
}

export default function LoopVideo({ className, src, poster, preload = "metadata", eager = false, ...rest }) {
  const ref = useRef(null);
  const [asImage, setAsImage] = useState(false);
  // before the first paint after hydration, so the video never gets a chance to start
  useLayoutEffect(() => { if (inAppBrowser()) setAsImage(true); }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v || asImage) return;
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute("muted", "");
    v.setAttribute("playsinline", "");
    v.setAttribute("webkit-playsinline", "");
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    // If a browser takes a clip fullscreen anyway, close it straight away and stop trying everywhere.
    const onFull = () => {
      try { if (v.webkitDisplayingFullscreen) v.webkitExitFullscreen(); } catch {}
      if (document.fullscreenElement === v) document.exitFullscreen?.().catch(() => {});
      v.pause();
      stopAll();
    };
    const onDocFull = () => { if (document.fullscreenElement === v) onFull(); };
    v.addEventListener("webkitbeginfullscreen", onFull);
    document.addEventListener("fullscreenchange", onDocFull);
    if (iosInApp()) {
      noInline = true;
      return () => {
        v.removeEventListener("webkitbeginfullscreen", onFull);
        document.removeEventListener("fullscreenchange", onDocFull);
      };
    }

    const tryPlay = () => {
      if (noInline) return;
      const p = v.play();
      if (p && p.then) {
        p.then(() => blocked.delete(v), (err) => {
          if (err?.name === "NotAllowedError") {
            blocked.add(v);
            listen();
          }
        });
      }
    };

    // Never pause a clip that hasn't started: pausing cancels the browser's own autoplay for good, and
    // TikTok's browser then refuses to restart it from script. So: when a clip comes on screen, give the
    // browser's autoplay a moment, and only if it still hasn't started, call play() ourselves.
    let timer;
    const io = new IntersectionObserver(([e]) => {
      onScreen.set(v, e.isIntersecting);
      clearTimeout(timer);
      if (e.isIntersecting && v.paused) {
        timer = setTimeout(() => { if (v.paused && onScreen.get(v)) tryPlay(); }, 700);
      }
    }, { threshold: 0.1 });
    io.observe(v);

    return () => {
      clearTimeout(timer);
      io.disconnect();
      blocked.delete(v);
      v.removeEventListener("webkitbeginfullscreen", onFull);
      document.removeEventListener("fullscreenchange", onDocFull);
    };
  }, [asImage]);

  function onClick(e) {
    const v = ref.current;
    if (v && v.paused && !noInline && blocked.has(v)) {
      e.preventDefault();
      e.stopPropagation();
      playAll();
    }
  }

  if (asImage) {
    const { "aria-label": label, "aria-hidden": hidden } = rest;
    return (
      <img
        className={className}
        src={src.replace(/\.mp4$/, ".webp")}
        alt={hidden ? "" : label || ""}
        aria-hidden={hidden}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        style={{ objectFit: "cover" }}
      />
    );
  }

  return (
    <video
      ref={ref}
      className={className}
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      webkit-playsinline="true"
      disablePictureInPicture
      preload={preload}
      onClick={onClick}
      {...rest}
    />
  );
}
