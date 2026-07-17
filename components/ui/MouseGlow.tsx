"use client";

import { useMousePosition } from "@/hooks/useMousePosition";
import { useMounted } from "@/hooks/useMounted";

export function MouseGlow() {
  const { x, y } = useMousePosition();
  const mounted = useMounted();

  if (!mounted) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
      style={{
        background: `radial-gradient(600px circle at ${x}px ${y}px, rgba(79, 70, 229, 0.04), transparent 60%)`,
      }}
    />
  );
}
