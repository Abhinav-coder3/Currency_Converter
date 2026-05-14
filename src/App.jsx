import { useState, useCallback } from 'react';
import './App.css';
import TickerBar from './components/TickerBar';
import PopularPairs from './components/PopularPairs';
import ConversionHistory from './components/ConversionHistory';
import { fetchRate, formatNumber, now, CURRENCIES, getCurrencySymbol } from './utils/currency';

/* ─── Icons (inline SVG — no external deps) ─────────────────────────────── */
const SwapIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 16V4m0 0L3 8m4-4l4 4" />
    <path d="M17 8v12m0 0l4-4m-4 4l-4-4" />
  </svg>
);

const ConvertIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 4 23 10 17 10" />
    <polyline points="1 20 1 14 7 14" />
    <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
  </svg>
);

const AlertIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

/* ─── App ────────────────────────────────────────────────────────────────── */
export default function App() {
  const [amount,       setAmount]       = useState('');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency,   setToCurrency]   = useState('EUR');
  const [result,       setResult]       = useState(null);
  const [rate,         setRate]         = useState(null);
  const [loading,      setLoading]      = useState(false);
  const [error,        setError]        = useState('');
  const [history,      setHistory]      = useState([]);

  /* ── Convert ─────────────────────────────────────────────────────────── */
  const handleConvert = useCallback(async () => {
    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
      setError('Please enter a valid positive amount.');
      return;
    }
    setError(''); setLoading(true); setResult(null); setRate(null);
    try {
      const r = await fetchRate(fromCurrency, toCurrency);
      const converted = (Number(amount) * r).toFixed(4);
      setRate(r);
      setResult(converted);
      setHistory(prev => [{
        fromCurrency, toCurrency,
        amount: `${formatNumber(Number(amount), 2)} ${fromCurrency}`,
        result: `${formatNumber(Number(converted), 2)} ${toCurrency}`,
        time: now(),
      }, ...prev].slice(0, 10));
    } catch (e) {
      setError(e.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [amount, fromCurrency, toCurrency]);

  /* ── Swap ────────────────────────────────────────────────────────────── */
  const handleSwap = () => {
    setFromCurrency(toCurrency); setToCurrency(fromCurrency);
    setResult(null); setRate(null); setError('');
  };

  const handleHistorySelect = (h) => {
    setFromCurrency(h.fromCurrency); setToCurrency(h.toCurrency);
    setResult(null); setRate(null); setError('');
  };

  const handlePairSelect = (from, to) => {
    setFromCurrency(from); setToCurrency(to);
    setResult(null); setRate(null); setError('');
  };

  const symbol = getCurrencySymbol(fromCurrency);

  return (
    /* ── Page wrapper: dark bg + radial neon glows via inline style ───── */
    <div
      className="min-h-screen flex flex-col items-center px-5 pt-10 pb-20 bg-[#020b18]"
      style={{
        background:
          'radial-gradient(ellipse 80% 60% at 20% -10%, rgba(0,212,255,0.08) 0%, transparent 60%), ' +
          'radial-gradient(ellipse 60% 50% at 80% 110%, rgba(123,47,255,0.08) 0%, transparent 60%), ' +
          '#020b18',
      }}
    >

      {/* ── Header ─────────────────────────────────────────────────────── */}
      <header className="w-full max-w-4xl text-center mb-10 animate-fade-down">

        {/* Live badge */}
        <div className="inline-flex items-center gap-2 bg-[rgba(0,212,255,0.07)] border border-[rgba(0,212,255,0.3)] rounded-full px-4 py-1.5 text-[11px] font-semibold text-[#00d4ff] tracking-[1.5px] uppercase mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00ff9d] shadow-[0_0_8px_#00ff9d] animate-pulse-dot" />
          Live Exchange Rates
        </div>

        {/* Title — gradient text via inline style (bg-clip-text) */}
        <h1
          className="font-orbitron font-extrabold leading-tight tracking-tight mb-3 drop-shadow-[0_0_20px_rgba(0,212,255,0.3)]"
          style={{
            fontSize: 'clamp(2rem,5vw,3.4rem)',
            background: 'linear-gradient(135deg,#00d4ff 0%,#7b2fff 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          CurrencyX Pro
        </h1>

        <p className="text-slate-400 text-base font-light tracking-wide">
          Real-time currency conversion across 25+ global currencies
        </p>
      </header>

      {/* ── Ticker ─────────────────────────────────────────────────────── */}
      <TickerBar />

      {/* ── Converter Card ─────────────────────────────────────────────── */}
      <main
        className="relative w-full max-w-lg p-9 rounded-2xl border border-[rgba(0,212,255,0.3)] backdrop-blur-xl overflow-hidden animate-fade-up"
        style={{
          background: 'rgba(6,26,46,0.75)',
          boxShadow: '0 24px 64px rgba(0,0,0,0.5), 0 0 80px rgba(0,212,255,0.05), inset 0 1px 0 rgba(255,255,255,0.05)',
          animationDelay: '0.1s',
        }}
      >
        {/* Top neon accent line — replaces ::before pseudo-element */}
        <div
          className="absolute top-0 left-0 right-0 h-0.5 opacity-80"
          style={{ background: 'linear-gradient(135deg,#00d4ff 0%,#7b2fff 100%)' }}
        />

        {/* ── Amount field ─────────────────────────────────────────────── */}
        <div className="mb-7">
          <label
            htmlFor="amount-input"
            className="block text-[10px] font-semibold tracking-[1.5px] uppercase text-slate-600 mb-2"
          >
            Amount
          </label>

          {/* Input wrapper: neon border + focus glow */}
          <div className="flex items-center bg-[rgba(0,212,255,0.04)] border border-[rgba(0,212,255,0.3)] rounded-xl overflow-hidden transition-all duration-300 focus-within:border-[#00d4ff] focus-within:shadow-[0_0_0_3px_rgba(0,212,255,0.12),0_0_20px_rgba(0,212,255,0.1)]">
            <span className="px-4 font-orbitron text-xl font-bold text-[#00d4ff] border-r border-[rgba(0,212,255,0.15)] h-[60px] flex items-center justify-center min-w-[54px]">
              {symbol}
            </span>
            <input
              id="amount-input"
              type="number"
              value={amount}
              onChange={e => { setAmount(e.target.value); setError(''); setResult(null); }}
              onKeyDown={e => e.key === 'Enter' && handleConvert()}
              placeholder="0.00"
              className="flex-1 bg-transparent border-none outline-none font-orbitron font-bold text-slate-100 px-5 h-[60px] tracking-wide placeholder:text-slate-700 placeholder:font-normal placeholder:text-xl"
              style={{ fontSize: '26px' }}
            />
          </div>
        </div>

        {/* ── Currency selectors row ────────────────────────────────────── */}
        <div className="grid grid-cols-[1fr_auto_1fr] gap-4 items-end mb-7">

          {/* FROM */}
          <div>
            <label htmlFor="from-currency" className="block text-[10px] font-semibold tracking-[1.5px] uppercase text-slate-600 mb-2">
              From
            </label>
            <div className="relative">
              <select
                id="from-currency"
                value={fromCurrency}
                onChange={e => { setFromCurrency(e.target.value); setResult(null); setRate(null); setError(''); }}
                className="w-full bg-[rgba(0,212,255,0.04)] border border-[rgba(0,212,255,0.3)] rounded-xl px-4 py-3.5 pr-10 text-slate-100 font-semibold cursor-pointer outline-none appearance-none transition-all duration-300 text-sm focus:border-[#00d4ff] focus:shadow-[0_0_0_3px_rgba(0,212,255,0.12)]"
              >
                {CURRENCIES.map(c => (
                  <option key={c.code} value={c.code}>{c.code} – {c.name}</option>
                ))}
              </select>
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#00d4ff] text-xs">▾</span>
            </div>
          </div>

          {/* SWAP button */}
          <button
            id="swap-button"
            onClick={handleSwap}
            aria-label="Swap currencies"
            className="w-12 h-12 rounded-full bg-[rgba(0,212,255,0.06)] border border-[rgba(0,212,255,0.3)] text-[#00d4ff] flex items-center justify-center hover:border-[#00d4ff] hover:bg-[rgba(0,212,255,0.12)] hover:rotate-180 hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] transition-all duration-300 cursor-pointer"
          >
            <SwapIcon />
          </button>

          {/* TO */}
          <div>
            <label htmlFor="to-currency" className="block text-[10px] font-semibold tracking-[1.5px] uppercase text-slate-600 mb-2">
              To
            </label>
            <div className="relative">
              <select
                id="to-currency"
                value={toCurrency}
                onChange={e => { setToCurrency(e.target.value); setResult(null); setRate(null); setError(''); }}
                className="w-full bg-[rgba(0,212,255,0.04)] border border-[rgba(0,212,255,0.3)] rounded-xl px-4 py-3.5 pr-10 text-slate-100 font-semibold cursor-pointer outline-none appearance-none transition-all duration-300 text-sm focus:border-[#00d4ff] focus:shadow-[0_0_0_3px_rgba(0,212,255,0.12)]"
              >
                {CURRENCIES.map(c => (
                  <option key={c.code} value={c.code}>{c.code} – {c.name}</option>
                ))}
              </select>
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#00d4ff] text-xs">▾</span>
            </div>
          </div>
        </div>

        {/* ── Convert Button ───────────────────────────────────────────── */}
        <button
          id="convert-button"
          onClick={handleConvert}
          disabled={loading || !amount}
          className="w-full h-14 rounded-xl text-white font-bold uppercase tracking-widest text-sm mb-7 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(0,212,255,0.4)] active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none cursor-pointer"
          style={{
            background: 'linear-gradient(135deg,#00d4ff 0%,#7b2fff 100%)',
            boxShadow: '0 4px 24px rgba(0,212,255,0.25)',
          }}
        >
          <span className="flex items-center justify-center gap-2.5">
            {loading ? (
              <>
                <span className="w-[18px] h-[18px] border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Converting…
              </>
            ) : (
              <>
                <ConvertIcon />
                Convert Now
              </>
            )}
          </span>
        </button>

        {/* ── Error message ─────────────────────────────────────────────── */}
        {error && (
          <div className="flex items-center gap-2.5 bg-rose-500/[0.08] border border-rose-500/30 rounded-xl px-4 py-3.5 text-rose-400 text-sm font-medium">
            <AlertIcon /> {error}
          </div>
        )}

        {/* ── Result panel ──────────────────────────────────────────────── */}
        {result && !error && (
          <div
            className="relative bg-[rgba(0,212,255,0.04)] border border-[rgba(0,212,255,0.25)] rounded-2xl p-7 text-center overflow-hidden"
          >
            {/* Top accent line */}
            <div
              className="absolute top-0 left-0 right-0 h-px opacity-50"
              style={{ background: 'linear-gradient(135deg,#00d4ff,#7b2fff)' }}
            />

            <p className="text-sm text-slate-400 mb-1 font-medium">
              <span className="text-slate-200 font-bold">
                {formatNumber(Number(amount), 2)} {fromCurrency}
              </span>{' '}equals
            </p>

            <p className="text-[10px] tracking-[1.5px] uppercase text-slate-600 mb-2">
              converted amount
            </p>

            {/* Large result number — gradient text via inline style */}
            <p
              className="font-orbitron font-extrabold leading-tight mb-1 [filter:drop-shadow(0_0_14px_rgba(0,212,255,0.45))]"
              style={{
                fontSize: 'clamp(2rem,6vw,3rem)',
                background: 'linear-gradient(135deg,#00d4ff 0%,#7b2fff 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              {formatNumber(Number(result), 2)}
            </p>

            <p className="text-base text-slate-400 font-semibold mb-5">{toCurrency}</p>

            {rate && (
              <div className="inline-flex items-center gap-2 bg-[rgba(0,212,255,0.06)] border border-[rgba(0,212,255,0.15)] rounded-full px-4 py-1.5 text-xs text-slate-400">
                <span>Rate:</span>
                <span className="text-[#00d4ff] font-semibold">
                  1 {fromCurrency} = {formatNumber(rate, 6)} {toCurrency}
                </span>
              </div>
            )}
          </div>
        )}
      </main>

      {/* ── Popular Pairs ─────────────────────────────────────────────────── */}
      <PopularPairs onSelect={handlePairSelect} />

      {/* ── Conversion History ────────────────────────────────────────────── */}
      <ConversionHistory
        history={history}
        onClear={() => setHistory([])}
        onSelect={handleHistorySelect}
      />

      {/* ── Stats row ─────────────────────────────────────────────────────── */}
      <div className="flex gap-8 justify-center flex-wrap mt-10">
        {[
          { value: '25+',  label: 'Currencies' },
          { value: 'Live', label: 'Rates'      },
          { value: 'Free', label: 'No API Key' },
        ].map(s => (
          <div key={s.label} className="flex flex-col items-center gap-1">
            <span
              className="font-orbitron text-xl font-bold text-[#00d4ff]"
              style={{ textShadow: '0 0 12px rgba(0,212,255,0.5)' }}
            >
              {s.value}
            </span>
            <span className="text-[10px] text-slate-600 tracking-[1.5px] uppercase">{s.label}</span>
          </div>
        ))}
      </div>

      {/* ── Footer ────────────────────────────────────────────────────────── */}
      <footer className="mt-12 text-center text-slate-700 text-xs">
        <p>
          Powered by{' '}
          <a
            href="https://exchangerate-api.com"
            target="_blank"
            rel="noreferrer"
            className="text-[rgba(0,212,255,0.5)] hover:text-[#00d4ff] transition-colors duration-200"
          >
            ExchangeRate-API
          </a>
        </p>
        <p className="mt-1">Rates are for informational purposes only.</p>
      </footer>
    </div>
  );
}
