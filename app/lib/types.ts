export type ExchangeTab = "swap" | "convert" | "buySell";

export type CurrencyCode = "USDT" | "USD" | "EUR" | "ZAR" | "BTC" | "ETH";

export type CurrencyOption = {
  code: CurrencyCode;
  label: string;
  network?: string; // опционально (например, "TRC20")
};

export type ExchangeFormState = {
  fromAmount: string;
  fromCurrency: CurrencyCode;
  toCurrency: CurrencyCode;
  email: string;
};

export type ExchangeQuote = {
  rate: number;
  fee: number;
  received: number;
};