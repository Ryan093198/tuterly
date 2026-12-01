"use client";

import { useEffect, useRef, useState } from "react";

// A silent looping clip that plays wherever tuterly.app is opened, most of all inside TikTok.
//
// Real video is the smooth option, so every browser gets the video first:
// - Normal browsers: set muted / playsinline as properties AND attributes; when a clip comes on screen and the
//   browser's own autoplay hasn't started it, call play(). If the browser refuses (Low Power Mode and the like),
//   the first real tap starts the clips on screen, and a tap on a frozen clip starts it without following its link.
// - In-app browsers (TikTok, Instagram, Facebook): hands off. No play() and no pause() from script, because
//   pausing a clip before it starts cancels autoplay for good and a play() there can open the fullscreen player.
//   The browser's own autoplay runs it. If a clip sits on screen and still won't start, that one clip swaps to
//   an animated WebP of the same footage (public/global/<name>.webp), which always moves.
// - Never fullscreen: if any browser opens a clip in the fullscreen player, it is closed at once and every clip
//   on the page swaps to its animated image.

const blocked = new Set(); // clips the browser refused to start (normal browsers)
const onScreen = new WeakMap(); // clip -> currently visible?
const swappers = new Set(); // setters that turn a clip into its animated image
let listening = false;
const EVENTS = ["click", "keydown"]; // real taps only: a scroll's touchend must not start anything

function inAppBrowser() {
  const ua = navigator.userAgent || "";
  const iosWebView = /iPhone|iPad|iPod/.test(ua) && !/Safari\//.test(ua);
  return iosWebView || /musical_ly|BytedanceWebview|TikTok|trill|Instagram|FBAN|FBAV|FB_IAB/i.test(ua);
}

function playAll() {
  for (const v of blocked) {
    if (!onScreen.get(v)) continue; // only what's on screen; the rest start when scrolled to
    const p = v.play();
    if (p && p.then) p.then(() => blocked.delete(v)).catch(() => {});
  }
}

function listen() {
  if (listening) return;
  listening = true;
  for (const ev of EVENTS) document.addEventListener(ev, playAll, { capture: true, passive: true });
}

function swapEverything() {
  for (const ev of EVENTS) document.removeEventListener(ev, playAll, { capture: true });
  blocked.clear();
  for (const s of swappers) s(true);
}

export default function LoopVideo({ className, src, poster, preload = "metadata", eager = false, ...rest }) {
  const ref = useRef(null);
  // A clip that appears after the page has loaded (a page switch, a panel opening) gets its animated image
  // straight away in in-app browsers: TikTok opens a video added after a tap in its fullscreen player.
  // Clips that arrive with the page render as video (matching the server HTML) and are handled below.
  const [asImage, setAsImage] = useState(() => typeof window !== "undefined" && window.__tgLoaded === true && inAppBrowser());

  useEffect(() => {
    window.__tgLoaded = true;
    swappers.add(setAsImage);
    return () => swappers.delete(setAsImage);
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v || asImage) return;
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute("muted", "");
    v.setAttribute("playsinline", "");
    v.setAttribute("webkit-playsinline", "");
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const onFull = () => {
      try { if (v.webkitDisplayingFullscreen) v.webkitExitFullscreen(); } catch {}
      if (document.fullscreenElement === v) document.exitFullscreen?.().catch(() => {});
      swapEverything();
    };
    const onDocFull = () => { if (document.fullscreenElement === v) onFull(); };
    v.addEventListener("webkitbeginfullscreen", onFull);
    document.addEventListener("fullscreenchange", onDocFull);

    const inApp = inAppBrowser();
    const started = () => !v.paused || v.currentTime > 0;
    const tryPlay = () => {
      const p = v.play();
      if (p && p.then) {
        p.then(() => blocked.delete(v), (err) => {
          if (err?.name === "NotAllowedError") { blocked.add(v); listen(); }
        });
      }
    };

    // In-app: once a clip has been on screen a while, check it is actually moving (its time advancing; a
    // frozen clip can still claim to be playing). One that has loaded but isn't moving is blocked, so it
    // becomes its animated image; one still loading gets a few more checks first.
    let timer, checks = 0, t0 = 0;
    const check = () => {
      if (!onScreen.get(v)) return;
      if (Math.abs(v.currentTime - t0) > 0.05) return; // moving
      checks += 1;
      if (v.readyState >= 2 || checks >= 4) setAsImage(true);
      else timer = setTimeout(check, 1500);
    };

    const io = new IntersectionObserver(([e]) => {
      onScreen.set(v, e.isIntersecting);
      clearTimeout(timer);
      if (!e.isIntersecting) return;
      if (inApp) { t0 = v.currentTime; timer = setTimeout(check, 1500); }
      else if (!started()) timer = setTimeout(() => { if (v.paused && onScreen.get(v)) tryPlay(); }, 700);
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
    if (v && v.paused && blocked.has(v)) {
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
