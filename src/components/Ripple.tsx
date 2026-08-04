// Recurring signature motif: concentric growth rings, echoing both a
// financial growth curve and the Ubuntu idea of outward-spreading value.
export function Ripple({
  size = 120,
  color = "#0F6342",
  opacity = 1,
  className,
}: {
  size?: number;
  color?: string;
  opacity?: number;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="60" cy="60" r="59" stroke={color} strokeOpacity={opacity * 0.25} />
      <circle cx="60" cy="60" r="42" stroke={color} strokeOpacity={opacity * 0.45} />
      <circle cx="60" cy="60" r="25" stroke={color} strokeOpacity={opacity * 0.7} />
      <circle cx="60" cy="60" r="8" fill={color} fillOpacity={opacity} />
    </svg>
  );
}
