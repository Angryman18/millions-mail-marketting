"use client";

import { useEffect, useRef } from "react";

/** How far the spotlight closes the gap to the cursor each frame (lower = lazier trail). */
const FOLLOW = 0.06;

/**
 * Hero grid that softly lights up around the cursor. The spotlight trails the
 * pointer with easing instead of snapping to it, and fades in/out slowly.
 */
export function HeroBackdrop() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    const section = element?.parentElement;
    if (!element || !section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let frame = 0;
    let started = false;

    const tick = () => {
      current.x += (target.x - current.x) * FOLLOW;
      current.y += (target.y - current.y) * FOLLOW;
      element.style.setProperty("--x", `${current.x}px`);
      element.style.setProperty("--y", `${current.y}px`);
      const settled = Math.abs(target.x - current.x) < 0.5 && Math.abs(target.y - current.y) < 0.5;
      frame = settled ? 0 : requestAnimationFrame(tick);
    };

    const move = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      target.x = event.clientX - rect.left;
      target.y = event.clientY - rect.top;
      if (!started) {
        current.x = target.x;
        current.y = target.y;
        started = true;
      }
      element.style.setProperty("--spot", "1");
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const leave = () => element.style.setProperty("--spot", "0");

    section.addEventListener("pointermove", move);
    section.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={ref} className="absolute inset-0 -z-10 [--spot:0] [--x:50%] [--y:30%]" aria-hidden="true">
      <div className="bg-grid absolute inset-0" />
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{
          opacity: "calc(var(--spot) * 0.55)",
          backgroundImage:
            "linear-gradient(to right, color-mix(in oklch, var(--primary) 35%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklch, var(--primary) 35%, transparent) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(260px circle at var(--x) var(--y), #000, transparent 75%)",
          WebkitMaskImage: "radial-gradient(260px circle at var(--x) var(--y), #000, transparent 75%)",
        }}
      />
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{
          opacity: "var(--spot)",
          background:
            "radial-gradient(420px circle at var(--x) var(--y), color-mix(in oklch, var(--primary) 5%, transparent), transparent 70%)",
        }}
      />
    </div>
  );
}
