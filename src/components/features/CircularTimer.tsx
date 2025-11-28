interface CircularTimerProps {
  timeRemaining: number;
  totalTime: number;
  size?: number;
}

export const CircularTimer = ({
  timeRemaining,
  totalTime,
  size = 200,
}: CircularTimerProps) => {
  const radius = (size - 20) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = ((totalTime - timeRemaining) / totalTime) * 100;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg
        width={size}
        height={size}
        className="transform -rotate-90 animate-breathe"
      >
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="hsl(var(--muted))"
          strokeWidth="10"
          fill="none"
          opacity="0.2"
        />
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="url(#gradient)"
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-1000 ease-linear"
        />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--zen-turquoise))" />
            <stop offset="100%" stopColor="hsl(var(--zen-mint))" />
          </linearGradient>
        </defs>
      </svg>

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl font-display font-bold gradient-text">
            {timeRemaining}
          </div>
          <div className="text-sm text-muted-foreground mt-1">segundos</div>
        </div>
      </div>
    </div>
  );
};
