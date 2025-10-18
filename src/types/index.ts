export interface CandleData {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface IndicatorData {
  time: number;
  value: number;
}

export interface MACDData {
  time: number;
  macd: number;
  signal: number;
  histogram: number;
}

export interface RSIData {
  time: number;
  value: number;
}

export interface ATRData {
  time: number;
  atr: number;
}

export interface BollingerBandsData {
  time: number;
  upper: number;
  middle: number;
  lower: number;
}

export interface StochasticData {
  time: number;
  k: number;
  d: number;
}

export interface WilliamsRData {
  time: number;
  value: number;
}

export interface CCIData {
  time: number;
  value: number;
}

export interface OBVData {
  time: number;
  value: number;
}

export interface VWAPData {
  time: number;
  value: number;
}

export interface Change24hData {
  time: number;
  change: number;
  changePercent: number;
}

export interface IndicatorSettings {
  ema20: boolean;
  ema200: boolean;
  rsi: boolean;
  macd: boolean;
  atr: boolean;
  sma50: boolean;
  sma100: boolean;
  bollinger: boolean;
  stoch: boolean;
  williams: boolean;
  cci: boolean;
  obv: boolean;
  vwap: boolean;
  change24h: boolean;
}

export type ChartType = 'candlestick' | 'line' | 'area' | 'bars';

export type LayoutType = 'single' | 'horizontal' | 'vertical' | 'grid' | 'triple-left' | 'triple-top' | 'pip';

export interface ChartSettings {
  symbol: string;
  timeframe: string;
  chartType: ChartType;
  indicators: IndicatorSettings;
}

export interface ChartPanelSettings {
  id: string;
  symbol: string;
  timeframe: string;
  chartType: ChartType;
  indicators: IndicatorSettings;
}

export interface BinanceKline {
  openTime: number;
  open: string;
  high: string;
  low: string;
  close: string;
  volume: string;
  closeTime: number;
  quoteAssetVolume: string;
  numberOfTrades: number;
  takerBuyBaseAssetVolume: string;
  takerBuyQuoteAssetVolume: string;
  ignore: string;
}

// Binance API actually returns arrays, not objects
export type BinanceKlineArray = [
  number, // openTime
  string, // open
  string, // high
  string, // low
  string, // close
  string, // volume
  number, // closeTime
  string, // quoteAssetVolume
  number, // numberOfTrades
  string, // takerBuyBaseAssetVolume
  string, // takerBuyQuoteAssetVolume
  string  // ignore
];

export interface BinanceWebSocketKline {
  e: string; // Event type
  E: number; // Event time
  s: string; // Symbol
  k: {
    t: number; // Kline start time
    T: number; // Kline close time
    s: string; // Symbol
    i: string; // Interval
    f: number; // First trade ID
    L: number; // Last trade ID
    o: string; // Open price
    c: string; // Close price
    h: string; // High price
    l: string; // Low price
    v: string; // Volume
    n: number; // Number of trades
    x: boolean; // Is this kline closed?
    q: string; // Quote asset volume
    V: string; // Taker buy base asset volume
    Q: string; // Taker buy quote asset volume
    B: string; // Ignore
  };
}
