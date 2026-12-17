const LightControlCard = ({
  isOn = false,
  brightness = 0,
  isUpdating = false,
  onToggle,
}) => {
  return (
    <div
      className={`min-w-0 rounded-xl border-l-4 p-5 shadow-sm transition-all ${
        isOn
          ? 'border-tech-warning bg-amber-50'
          : 'border-slate-400 bg-white'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p
            className={`text-xs font-bold uppercase tracking-wider ${
              isOn ? 'text-tech-warning' : 'text-slate-500'
            }`}
          >
            Smart Light Control
          </p>
          <h2 className="mt-2 text-2xl font-black leading-none text-slate-900">
            {isOn ? 'MENYALA (ON)' : 'MATI (OFF)'}
          </h2>
          <p className="mt-1 text-xs font-medium text-slate-500">
            Intensitas Cahaya: <span className="font-bold">{brightness}%</span>
          </p>
        </div>

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-full transition-colors ${
            isOn
              ? 'bg-amber-200/80 text-tech-warning shadow-inner'
              : 'bg-slate-100 text-slate-400'
          }`}
          aria-hidden="true"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-7 w-7"
          >
            <path d="M12 2a7 7 0 0 0-4.95 11.95c.63.63 1.2 1.48 1.4 2.38l.12.57h6.86l.12-.57c.2-.9.77-1.75 1.4-2.38A7 7 0 0 0 12 2Zm-2.5 16.5a1 1 0 0 0 0 2h5a1 1 0 1 0 0-2h-5Zm1 3a1 1 0 0 0 0 1.5h3a1 1 0 1 0 0-1.5h-3Z" />
          </svg>
        </div>
      </div>

      <div className="mt-4 border-t border-black/5 pt-3">
        <button
          type="button"
          onClick={onToggle}
          disabled={isUpdating}
          className={`w-full rounded-lg px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors disabled:opacity-60 ${
            isOn
              ? 'bg-tech-warning hover:bg-amber-600'
              : 'bg-tech-primary hover:bg-blue-600'
          }`}
        >
          {isUpdating
            ? 'Memproses...'
            : isOn
              ? 'Matikan Lampu'
              : 'Nyalakan Lampu'}
        </button>
      </div>
    </div>
  );
};

export default LightControlCard;
