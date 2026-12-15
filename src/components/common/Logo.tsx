export function Logo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      className={`text-primary ${className}`}
      aria-hidden="true"
    >
      {/* Rack frame */}
      <rect
        x="14"
        y="14"
        width="72"
        height="72"
        rx="16"
        fill="currentColor"
        fillOpacity="0.08"
      />

      {/* Server slots, heaviest on top */}
      <rect x="24" y="26" width="52" height="14" rx="4" fill="currentColor" />
      <rect
        x="24"
        y="43"
        width="52"
        height="14"
        rx="4"
        fill="currentColor"
        fillOpacity="0.6"
      />
      <rect
        x="24"
        y="60"
        width="52"
        height="14"
        rx="4"
        fill="currentColor"
        fillOpacity="0.35"
      />

      {/* Status LEDs */}
      <circle cx="32" cy="33" r="2.5" fill="hsl(var(--background))" />
      <circle cx="32" cy="50" r="2.5" fill="hsl(var(--background))" />
      <circle cx="32" cy="67" r="2.5" fill="hsl(var(--background))" />
    </svg>
  );
}
