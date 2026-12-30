"use client";
import * as React from "react";

const grid = (alpha: number) =>
  `linear-gradient(to right, rgba(255,255,255,${alpha}) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,${alpha}) 1px, transparent 1px)`;
const spot = "radial-gradient(260px circle at var(--x, -400px) var(--y, -400px), black, transparent)";

/** Grid halus; di perangkat ber-mouse, cahaya mengikuti kursor. */
export function HeroGlow() {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = ref.current;
    const section = el?.parentElement;
    if (!el || !section) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = section.getBoundingClientRect();
      el.style.setProperty("--x", `${e.clientX - rect.left}px`);
      el.style.setProperty("--y", `${e.clientY - rect.top}px`);
    };
    section.addEventListener("pointermove", move);
    return () => section.removeEventListener("pointermove", move);
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 motion-reduce:hidden">
      <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,black_35%,transparent_95%)]" style={{ backgroundImage: grid(0.06), backgroundSize: "48px 48px" }} />
      <div className="absolute inset-0" style={{ backgroundImage: grid(0.25), backgroundSize: "48px 48px", maskImage: spot, WebkitMaskImage: spot }} />
    </div>
  );
}
