const TICKER_ITEMS = [
  { pair: 'USD/EUR', rate: '0.9231', change: '+0.12%', up: true  },
  { pair: 'USD/GBP', rate: '0.7854', change: '-0.08%', up: false },
  { pair: 'USD/JPY', rate: '149.32', change: '+0.34%', up: true  },
  { pair: 'EUR/GBP', rate: '0.8511', change: '+0.05%', up: true  },
  { pair: 'GBP/JPY', rate: '190.11', change: '-0.21%', up: false },
  { pair: 'USD/CAD', rate: '1.3612', change: '+0.09%', up: true  },
  { pair: 'AUD/USD', rate: '0.6543', change: '-0.15%', up: false },
  { pair: 'USD/CHF', rate: '0.8932', change: '+0.07%', up: true  },
  { pair: 'USD/INR', rate: '83.42',  change: '+0.03%', up: true  },
  { pair: 'BTC/USD', rate: '67,420', change: '+1.24%', up: true  },
];

// Duplicated for seamless infinite scroll
const ALL = [...TICKER_ITEMS, ...TICKER_ITEMS];

export default function TickerBar() {
  return (
    <div className="w-full max-w-4xl overflow-hidden bg-[rgba(0,212,255,0.04)] border border-[rgba(0,212,255,0.1)] rounded-full py-2.5 mb-10">
      {/* animate-ticker is defined in tailwind.config.js keyframes */}
      <div className="animate-ticker flex gap-12 whitespace-nowrap w-max">
        {ALL.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 flex-shrink-0"
          >
            <span className="font-orbitron text-[#00d4ff] text-[10px] tracking-wider">
              {item.pair}
            </span>
            <span className="text-slate-200">{item.rate}</span>
            <span className={item.up ? 'text-[#00ff9d]' : 'text-rose-400'}>
              {item.change}
            </span>
            <span className="text-slate-700">|</span>
          </span>
        ))}
      </div>
    </div>
  );
}
