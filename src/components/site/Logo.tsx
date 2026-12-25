export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 48 44" className="h-8 w-auto" aria-hidden="true">
        <path d="M1 3l13 4.5 10 25 10-25L47 3 29 42H19z" fill="currentColor" />
        <path
          d="M14.5 10l9.5 22 9.5-22"
          fill="none"
          stroke="var(--brand)"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
      </svg>
      <span className="font-display text-xl font-semibold tracking-[0.18em]">VION</span>
    </span>
  );
}
