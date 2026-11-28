export function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`font-display text-[1.65rem] font-semibold leading-none tracking-[-0.045em] ${className}`}
    >
      kova<span className="text-accent">.</span>
    </span>
  );
}
