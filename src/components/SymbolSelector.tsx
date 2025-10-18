import React from 'react';
import { useChartStore } from '../stores/useChartStore';

const POPULAR_SYMBOLS = [
  { symbol: 'BTCUSDT', name: 'Bitcoin / USDT', icon: '₿' },
  { symbol: 'ETHUSDT', name: 'Ethereum / USDT', icon: 'Ξ' },
  { symbol: 'BNBUSDT', name: 'Binance Coin / USDT', icon: 'BNB' },
  { symbol: 'SOLUSDT', name: 'Solana / USDT', icon: 'SOL' },
  { symbol: 'XRPUSDT', name: 'Ripple / USDT', icon: 'XRP' },
  { symbol: 'ADAUSDT', name: 'Cardano / USDT', icon: 'ADA' },
  { symbol: 'DOGEUSDT', name: 'Dogecoin / USDT', icon: 'DOGE' },
  { symbol: 'MATICUSDT', name: 'Polygon / USDT', icon: 'MATIC' },
  { symbol: 'DOTUSDT', name: 'Polkadot / USDT', icon: 'DOT' },
  { symbol: 'AVAXUSDT', name: 'Avalanche / USDT', icon: 'AVAX' },
  { symbol: 'LINKUSDT', name: 'Chainlink / USDT', icon: 'LINK' },
  { symbol: 'UNIUSDT', name: 'Uniswap / USDT', icon: 'UNI' },
  { symbol: 'ATOMUSDT', name: 'Cosmos / USDT', icon: 'ATOM' },
  { symbol: 'LTCUSDT', name: 'Litecoin / USDT', icon: 'LTC' },
  { symbol: 'ETCUSDT', name: 'Ethereum Classic / USDT', icon: 'ETC' },
];

const TIMEFRAMES = [
  { value: '1m', label: '1 Minute' },
  { value: '5m', label: '5 Minutes' },
  { value: '15m', label: '15 Minutes' },
  { value: '30m', label: '30 Minutes' },
  { value: '1h', label: '1 Hour' },
  { value: '4h', label: '4 Hours' },
  { value: '1d', label: '1 Day' },
  { value: '1w', label: '1 Week' },
];

export const SymbolSelector: React.FC = () => {
  const { settings, setSymbol, setTimeframe } = useChartStore();

  const handleSymbolChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSymbol(e.target.value);
  };

  const handleTimeframeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setTimeframe(e.target.value);
  };

  const currentSymbol = POPULAR_SYMBOLS.find(s => s.symbol === settings.symbol);

  return (
    <div className="flex items-center space-x-4 bg-white border-b border-gray-200 px-4 py-3">
      {/* Symbol Selector */}
      <div className="flex items-center space-x-2">
        <label className="text-sm font-medium text-gray-700">Symbol:</label>
        <select
          value={settings.symbol}
          onChange={handleSymbolChange}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm font-medium"
        >
          {POPULAR_SYMBOLS.map((sym) => (
            <option key={sym.symbol} value={sym.symbol}>
              {sym.icon} {sym.name}
            </option>
          ))}
        </select>
      </div>

      {/* Timeframe Selector */}
      <div className="flex items-center space-x-2">
        <label className="text-sm font-medium text-gray-700">Timeframe:</label>
        <select
          value={settings.timeframe}
          onChange={handleTimeframeChange}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
        >
          {TIMEFRAMES.map((tf) => (
            <option key={tf.value} value={tf.value}>
              {tf.label}
            </option>
          ))}
        </select>
      </div>

      {/* Current Selection Display */}
      <div className="flex-1 flex items-center justify-end space-x-2">
        <div className="bg-blue-50 px-3 py-1 rounded-lg">
          <span className="text-sm font-medium text-blue-700">
            {currentSymbol?.icon} {settings.symbol}
          </span>
        </div>
        <div className="bg-green-50 px-3 py-1 rounded-lg">
          <span className="text-sm font-medium text-green-700">
            📊 {TIMEFRAMES.find(tf => tf.value === settings.timeframe)?.label || settings.timeframe}
          </span>
        </div>
      </div>
    </div>
  );
};


