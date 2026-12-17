const StatusCard = ({ label, value, unit, status, isCompact = false }) => {
  const statusStyles = {
    OK: {
      border: 'border-tech-primary',
      background: 'bg-blue-50',
      accent: 'text-tech-primary',
      badge: 'text-blue-700',
      message: 'SYSTEM SECURE',
    },
    WARNING: {
      border: 'border-tech-warning',
      background: 'bg-amber-50',
      accent: 'text-tech-warning',
      badge: 'text-amber-700',
      message: 'ACTION REQUIRED',
    },
    DANGER: {
      border: 'border-tech-danger',
      background: 'bg-red-50',
      accent: 'text-tech-danger',
      badge: 'text-red-700',
      message: 'CRITICAL ALERT',
    },
  };

  const style = statusStyles[status] || {
    border: 'border-slate-300',
    background: 'bg-slate-50',
    accent: 'text-slate-500',
    badge: 'text-slate-600',
    message: 'UNKNOWN STATUS',
  };

  return (
    <div
      className={`min-w-0 rounded-xl border-l-8 ${style.border} ${style.background} p-5 shadow-sm transition-all`}
    >
      <p
        className={`truncate text-xs font-bold uppercase tracking-wider ${style.accent}`}
      >
        {label}
      </p>

      <div className="mt-2 flex items-baseline gap-1.5">
        <h2 className="text-3xl font-black leading-none text-slate-900">
          {value}
        </h2>
        <span className={`text-sm font-bold ${style.accent}`}>{unit}</span>
      </div>

      {!isCompact && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-black/5 pt-3">
          <span className={`text-[11px] font-semibold ${style.accent}`}>
            INTEGRITY STATUS:
          </span>
          <span
            className={`rounded border border-black/5 bg-white/80 px-2 py-0.5 text-[11px] font-black ${style.badge}`}
          >
            {style.message}
          </span>
        </div>
      )}
    </div>
  );
};

export default StatusCard;
