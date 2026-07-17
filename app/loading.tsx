export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-16 h-16">
          <div
            className="absolute inset-0 rounded-full border-2 border-accent/20"
          />
          <div
            className="absolute inset-0 rounded-full border-2 border-transparent border-t-accent"
            style={{ animation: "spin-slow 1s linear infinite" }}
          />
        </div>
        <p className="text-sm text-muted font-mono tracking-widest">Loading...</p>
      </div>
    </div>
  );
}
