// Currency constants for the essay writing portal
export const CURRENCIES = {
  USD: { code: 'USD', symbol: '$', name: 'US Dollar' },
  EUR: { code: 'EUR', symbol: '€', name: 'Euro' },
  GBP: { code: 'GBP', symbol: '£', name: 'British Pound' },
  CAD: { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar' },
  AUD: { code: 'AUD', symbol: 'A$', name: 'Australian Dollar' },
  JPY: { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
  CHF: { code: 'CHF', symbol: 'CHF', name: 'Swiss Franc' },
  CNY: { code: 'CNY', symbol: '¥', name: 'Chinese Yuan' },
  INR: { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
  SGD: { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar' },
  NZD: { code: 'NZD', symbol: 'NZ$', name: 'New Zealand Dollar' },
  SEK: { code: 'SEK', symbol: 'kr', name: 'Swedish Krona' },
  NOK: { code: 'NOK', symbol: 'kr', name: 'Norwegian Krone' },
  DKK: { code: 'DKK', symbol: 'kr', name: 'Danish Krone' },
  ZAR: { code: 'ZAR', symbol: 'R', name: 'South African Rand' },
};

// Default currency
export const DEFAULT_CURRENCY = 'USD';

// Currency options for dropdowns
export const CURRENCY_OPTIONS = Object.values(CURRENCIES).map((currency) => ({
  value: currency.code,
  label: `${currency.code} - ${currency.name}`,
  symbol: currency.symbol,
}));

// Helper function to get currency symbol
export const getCurrencySymbol = (currencyCode) => {
  return CURRENCIES[currencyCode]?.symbol || '$';
};

// Helper function to format amount with currency
export const formatCurrency = (amount, currencyCode = DEFAULT_CURRENCY) => {
  const currency = CURRENCIES[currencyCode];
  if (!currency) return `$${amount?.toFixed(2) || '0.00'}`;

  // For currencies that use symbol after amount (like SEK, NOK, DKK)
  if (['SEK', 'NOK', 'DKK'].includes(currencyCode)) {
    return `${(amount || 0)?.toFixed(2) || '0.00'} ${currency.symbol}`;
  }

  // For most currencies, symbol comes before amount
  return `${currency?.symbol} ${amount || '0.00'}`;
};
