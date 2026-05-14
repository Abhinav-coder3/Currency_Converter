const PAIRS = [
  { from: 'USD', to: 'EUR', label: 'USD → EUR' },
  { from: 'USD', to: 'GBP', label: 'USD → GBP' },
  { from: 'EUR', to: 'JPY', label: 'EUR → JPY' },
  { from: 'GBP', to: 'USD', label: 'GBP → USD' },
  { from: 'USD', to: 'INR', label: 'USD → INR' },
  { from: 'USD', to: 'CAD', label: 'USD → CAD' },
];

export default function PopularPairs({ onSelect }) {
  return (
    <div className="w-full max-w-lg mt-8">
      <p className="text-[10px] font-semibold tracking-[2px] uppercase text-slate-600 text-center mb-4">
        Popular Pairs
      </p>

      <div className="grid grid-cols-3 gap-2.5">
        {PAIRS.map((p) => (
          <button
            key={p.label}
            onClick={() => onSelect(p.from, p.to)}
            className="
              bg-[rgba(6,26,46,0.6)]
              border border-[rgba(0,212,255,0.1)]
              rounded-xl p-3.5 text-center cursor-pointer
              hover:border-[rgba(0,212,255,0.5)]
              hover:bg-[rgba(0,212,255,0.06)]
              hover:-translate-y-0.5
              transition-all duration-300
              group
            "
          >
            <p className="font-orbitron text-[#00d4ff] text-[11px] font-bold tracking-wide mb-0.5 group-hover:text-[#00fff7] transition-colors duration-200">
              {p.label}
            </p>
            <p className="text-[10px] text-slate-600">click to use</p>
          </button>
        ))}
      </div>
    </div>
  );
}
