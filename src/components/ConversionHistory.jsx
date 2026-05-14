export default function ConversionHistory({ history, onClear, onSelect }) {
  if (!history.length) return null;

  return (
    <div className="w-full max-w-lg mt-8">
      {/* Header row */}
      <div className="flex items-center justify-between mb-3">
        <p className="text-[10px] font-semibold tracking-[2px] uppercase text-slate-600">
          Recent Conversions
        </p>
        <button
          onClick={onClear}
          className="
            text-[10px] font-semibold
            text-rose-400/70 border border-rose-400/20 rounded-lg px-3 py-1
            hover:text-rose-400 hover:border-rose-400/50 hover:bg-rose-400/10
            transition-all duration-200 cursor-pointer
          "
        >
          Clear All
        </button>
      </div>

      {/* History items */}
      <div className="flex flex-col gap-2">
        {history.slice(0, 5).map((h, i) => (
          <button
            key={i}
            onClick={() => onSelect(h)}
            className="
              w-full text-left
              bg-[rgba(6,26,46,0.6)]
              border border-[rgba(0,212,255,0.1)]
              rounded-xl px-4 py-3
              flex justify-between items-center
              hover:border-[rgba(0,212,255,0.3)]
              transition-all duration-200 cursor-pointer
            "
          >
            <div>
              <span className="font-orbitron text-[#00d4ff] text-[11px] font-bold tracking-wide">
                {h.fromCurrency} → {h.toCurrency}
              </span>
              <span className="block text-xs text-slate-500 mt-0.5">
                {h.amount} → {h.result}
              </span>
            </div>
            <span className="text-[10px] text-slate-700 flex-shrink-0 ml-2">{h.time}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
