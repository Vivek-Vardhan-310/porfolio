"use client";

export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Base grid */}
      <div className="absolute inset-0 bg-grid" />

      {/* Floating blobs */}
      <div
        className="absolute top-1/4 -left-20 w-72 h-72 rounded-full opacity-30 blur-[100px]"
        style={{
          background: "radial-gradient(circle, rgba(79, 70, 229, 0.4), transparent)",
          animation: "float 15s ease-in-out infinite",
        }}
      />
      <div
        className="absolute top-3/4 -right-20 w-80 h-80 rounded-full opacity-20 blur-[100px]"
        style={{
          background: "radial-gradient(circle, rgba(6, 182, 212, 0.3), transparent)",
          animation: "float-reverse 18s ease-in-out infinite",
        }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-10 blur-[120px]"
        style={{
          background: "radial-gradient(circle, rgba(79, 70, 229, 0.3), transparent)",
          animation: "pulse-glow 8s ease-in-out infinite",
        }}
      />
    </div>
  );
}
