"use client";

import { useEffect, useRef } from "react";

// A silent looping clip that actually plays inside in-app browsers.
//
// TikTok's and Instagram's in-app browsers (and iOS Low Power Mode) refuse to
// autoplay any video, muted or not, until the visitor has touched the page, so
// a plain <video autoPlay muted> stays frozen on its poster. Most tuterly.app
// visitors arrive that way. So:
// - set muted / playsinline as properties AND attributes, then call play();
// - if the browser refuses, the first tap or key press anywhere on the page
//   unlocks every clip at once (play() is allowed inside that gesture, and a
//   clip played once stays unlocked); clips off screen are paused again
//   straight away and start when scrolled to;
// - a tap on a frozen clip itself starts it without following its link.
// Clips also pause while off screen and resume when scrolled back to.

const blocked = new Set(); // clips the browser refused to start
const onScreen = new WeakMap(); // clip -> currently visible?
let listening = false;

function playAll() {
  for (const v of blocked) {
    const p = v.play();
    if (p && p.then) {
      p.then(() => {
        blocked.delete(v);
        if (!onScreen.get(v)) v.pause();
      }).catch(() => {});
    }
  }
}

function listen() {
  if (listening) return;
  listening = true;
  for (const ev of ["touchend", "pointerup", "click", "keydown"]) {
    document.addEventListener(ev, playAll, { capture: true, passive: true });
  }
}

export default function LoopVideo({ className, src, poster, preload = "metadata", ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute("muted", "");
    v.setAttribute("playsinline", "");
    v.setAttribute("webkit-playsinline", "");
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const tryPlay = () => {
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

    // Register up front so the first tap unlocks clips further down the page too.
    blocked.add(v);
    listen();
    const io = new IntersectionObserver(([e]) => {
      onScreen.set(v, e.isIntersecting);
      if (e.isIntersecting) tryPlay();
      else if (!v.paused) v.pause();
    }, { threshold: 0.1 });
    io.observe(v);

    return () => {
      io.disconnect();
      blocked.delete(v);
    };
  }, []);

  function onClick(e) {
    const v = ref.current;
    if (v && v.paused && blocked.has(v)) {
      e.preventDefault();
      e.stopPropagation();
      playAll();
    }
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
