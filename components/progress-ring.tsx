export function ProgressRing({ value, size = 88 }: { value: number; size?: number }) {
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - value / 100);
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox="0 0 88 88" aria-label={`${value}% complete`}>
        <circle cx="44" cy="44" r={radius} fill="none" stroke="var(--border)" strokeWidth="8" />
        <circle cx="44" cy="44" r={radius} fill="none" stroke="var(--accent)" strokeWidth="8"
          strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset}
          transform="rotate(-90 44 44)" />
      </svg>
      <strong className="absolute text-lg">{value}%</strong>
    </div>
  );
}
