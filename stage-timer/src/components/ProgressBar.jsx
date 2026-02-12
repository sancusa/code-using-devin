import { useMemo } from 'react';

export function HorizontalProgressBar({ progress, color }) {
  return (
    <div className="w-full h-2 rounded-full overflow-hidden" style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}>
      <div
        className="h-full rounded-full transition-all duration-300 ease-linear"
        style={{
          width: `${Math.max(0, Math.min(100, progress * 100))}%`,
          backgroundColor: color,
        }}
      />
    </div>
  );
}

export function CircularProgressBar({ progress, color, size = 400 }) {
  const strokeWidth = size * 0.02;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const offset = useMemo(() => {
    return circumference * (1 - Math.max(0, Math.min(1, progress)));
  }, [circumference, progress]);

  return (
    <svg
      width={size}
      height={size}
      className="absolute inset-0 m-auto -rotate-90"
      style={{ opacity: 0.3 }}
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="rgba(255,255,255,0.05)"
        strokeWidth={strokeWidth}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
        className="transition-all duration-300 ease-linear"
      />
    </svg>
  );
}
