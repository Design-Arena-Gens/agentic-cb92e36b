type ProgressRingProps = {
  value: number;
  label: string;
  subtitle?: string;
  size?: number;
};

const clamp = (value: number) => Math.min(Math.max(value, 0), 100);

export function ProgressRing({
  value,
  label,
  subtitle,
  size = 120,
}: ProgressRingProps) {
  const normalized = clamp(value);
  const angle = (normalized / 100) * 360;

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className="relative flex items-center justify-center"
        style={{ width: size, height: size }}
      >
        <div
          className="absolute inset-0 rounded-full shadow-[0_12px_40px_-20px_rgba(14,116,144,0.45)]"
          style={{
            background: `conic-gradient(#0ea5e9 ${angle}deg, rgba(14,116,144,0.15) ${angle}deg)`,
          }}
        ></div>
        <div className="absolute inset-[10%] rounded-full bg-white" />
        <div className="relative z-10 flex flex-col items-center justify-center">
          <span className="text-2xl font-semibold text-slate-900">
            {normalized}%
          </span>
          <span className="text-xs uppercase tracking-wide text-slate-400">
            Complete
          </span>
        </div>
      </div>
      <div className="text-center">
        <p className="text-sm font-medium text-slate-900">{label}</p>
        {subtitle ? (
          <p className="text-xs text-slate-500">{subtitle}</p>
        ) : null}
      </div>
    </div>
  );
}
