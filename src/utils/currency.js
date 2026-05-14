// Free open-source exchange rate API (no key needed)
const BASE_URL = 'https://api.exchangerate-api.com/v4/latest';

export async function fetchRate(from, to) {
  const res = await fetch(`${BASE_URL}/${from}`);
  if (!res.ok) throw new Error('Failed to fetch exchange rates. Please try again.');
  const data = await res.json();
  const rate = data.rates[to];
  if (!rate) throw new Error(`No rate found for ${to}`);
  return rate;
}

export function formatNumber(n, decimals = 4) {
  if (n === null || n === undefined) return '';
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: decimals,
  }).format(n);
}

export function now() {
  return new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

export const CURRENCIES = [
  { code: 'USD', name: 'US Dollar',          symbol: '$'  },
  { code: 'EUR', name: 'Euro',               symbol: '€'  },
  { code: 'GBP', name: 'British Pound',      symbol: '£'  },
  { code: 'JPY', name: 'Japanese Yen',       symbol: '¥'  },
  { code: 'AUD', name: 'Australian Dollar',  symbol: 'A$' },
  { code: 'CAD', name: 'Canadian Dollar',    symbol: 'C$' },
  { code: 'CHF', name: 'Swiss Franc',        symbol: 'Fr' },
  { code: 'CNY', name: 'Chinese Yuan',       symbol: '¥'  },
  { code: 'INR', name: 'Indian Rupee',       symbol: '₹'  },
  { code: 'MXN', name: 'Mexican Peso',       symbol: '$'  },
  { code: 'BRL', name: 'Brazilian Real',     symbol: 'R$' },
  { code: 'KRW', name: 'South Korean Won',   symbol: '₩'  },
  { code: 'SGD', name: 'Singapore Dollar',   symbol: 'S$' },
  { code: 'HKD', name: 'Hong Kong Dollar',   symbol: 'HK$'},
  { code: 'NOK', name: 'Norwegian Krone',    symbol: 'kr' },
  { code: 'SEK', name: 'Swedish Krona',      symbol: 'kr' },
  { code: 'DKK', name: 'Danish Krone',       symbol: 'kr' },
  { code: 'NZD', name: 'New Zealand Dollar', symbol: 'NZ$'},
  { code: 'ZAR', name: 'South African Rand', symbol: 'R'  },
  { code: 'TRY', name: 'Turkish Lira',       symbol: '₺'  },
  { code: 'AED', name: 'UAE Dirham',         symbol: 'د.إ'},
  { code: 'SAR', name: 'Saudi Riyal',        symbol: '﷼'  },
  { code: 'THB', name: 'Thai Baht',          symbol: '฿'  },
  { code: 'PLN', name: 'Polish Zloty',       symbol: 'zł' },
  { code: 'PHP', name: 'Philippine Peso',    symbol: '₱'  },
];

export function getCurrencySymbol(code) {
  return CURRENCIES.find(c => c.code === code)?.symbol ?? code;
}
