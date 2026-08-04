export function Brushstroke({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 24"
      preserveAspectRatio="none"
      className={`h-6 w-full ${className}`}
    >
      <path
        d="M4 16C120 6 210 19 330 12s180-9 300 2 210 12 330 3 216-9 232-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.5"
      />
      <path
        d="M40 20c150-8 250 4 400-2s250 7 400 1 300-7 320-9"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.28"
      />
    </svg>
  );
}