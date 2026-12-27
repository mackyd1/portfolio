"use client";

import { useEffect } from "react";

export function Spotlight() {
  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      document.documentElement.style.setProperty("--spot-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--spot-y", `${event.clientY}px`);
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 hidden transition duration-300 lg:block"
      style={{
        background:
          "radial-gradient(600px at var(--spot-x, 50%) var(--spot-y, 20%), rgba(227, 154, 92, 0.14), transparent 80%)",
      }}
    />
  );
}
