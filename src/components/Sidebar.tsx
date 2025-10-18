import React, { useState } from 'react';
import { useChartStore } from '../stores/useChartStore';

export const Sidebar: React.FC = () => {
  const { settings, layoutType, setLayoutType, setChartType, toggleIndicator } = useChartStore();
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setActiveSection(activeSection === section ? null : section);
  };

  return (
    <div className="w-16 bg-gradient-to-b from-gray-50 to-gray-100 border-r border-gray-200 flex flex-col items-center py-4 space-y-2">
      {/* Layout Button */}
      <div className="relative">
        <button
          onClick={() => toggleSection('layouts')}
          className={`w-12 h-12 rounded-lg flex flex-col items-center justify-center transition-all ${
            activeSection === 'layouts'
              ? 'text-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
          title="Chart Layouts"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
          </svg>
          <span className="text-[10px] mt-1">Layout</span>
        </button>

        {/* Layout Dropdown */}
        {activeSection === 'layouts' && (
          <div className="absolute left-16 top-0 ml-2 w-72 bg-white rounded-lg shadow-2xl border border-gray-200 z-50">
            <div className="p-3">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold text-gray-900">Chart Layouts</h3>
                <button
                  onClick={() => setActiveSection(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {/* Single */}
                <button
                  onClick={() => { setLayoutType('single'); setActiveSection(null); }}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    layoutType === 'single' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="aspect-video bg-gradient-to-br from-blue-400 to-blue-600 rounded mb-2"></div>
                  <p className="text-xs font-medium text-center">Single</p>
                </button>

                {/* Horizontal */}
                <button
                  onClick={() => { setLayoutType('horizontal'); setActiveSection(null); }}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    layoutType === 'horizontal' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="aspect-video flex gap-1 mb-2">
                    <div className="flex-1 bg-gradient-to-br from-blue-400 to-blue-600 rounded"></div>
                    <div className="flex-1 bg-gradient-to-br from-purple-400 to-purple-600 rounded"></div>
                  </div>
                  <p className="text-xs font-medium text-center">Horizontal</p>
                </button>

                {/* Vertical */}
                <button
                  onClick={() => { setLayoutType('vertical'); setActiveSection(null); }}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    layoutType === 'vertical' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="aspect-video flex flex-col gap-1 mb-2">
                    <div className="flex-1 bg-gradient-to-br from-blue-400 to-blue-600 rounded"></div>
                    <div className="flex-1 bg-gradient-to-br from-purple-400 to-purple-600 rounded"></div>
                  </div>
                  <p className="text-xs font-medium text-center">Vertical</p>
                </button>

                {/* Grid */}
                <button
                  onClick={() => { setLayoutType('grid'); setActiveSection(null); }}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    layoutType === 'grid' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="aspect-video grid grid-cols-2 grid-rows-2 gap-1 mb-2">
                    <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded"></div>
                    <div className="bg-gradient-to-br from-purple-400 to-purple-600 rounded"></div>
                    <div className="bg-gradient-to-br from-green-400 to-green-600 rounded"></div>
                    <div className="bg-gradient-to-br from-orange-400 to-orange-600 rounded"></div>
                  </div>
                  <p className="text-xs font-medium text-center">Grid 2x2</p>
                </button>

                {/* Triple Left */}
                <button
                  onClick={() => { setLayoutType('triple-left'); setActiveSection(null); }}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    layoutType === 'triple-left' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="aspect-video flex gap-1 mb-2">
                    <div className="flex-[2] bg-gradient-to-br from-blue-400 to-blue-600 rounded"></div>
                    <div className="flex-1 flex flex-col gap-1">
                      <div className="flex-1 bg-gradient-to-br from-purple-400 to-purple-600 rounded"></div>
                      <div className="flex-1 bg-gradient-to-br from-green-400 to-green-600 rounded"></div>
                    </div>
                  </div>
                  <p className="text-xs font-medium text-center">Triple Left</p>
                </button>

                {/* Triple Top */}
                <button
                  onClick={() => { setLayoutType('triple-top'); setActiveSection(null); }}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    layoutType === 'triple-top' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="aspect-video flex flex-col gap-1 mb-2">
                    <div className="flex-[2] bg-gradient-to-br from-blue-400 to-blue-600 rounded"></div>
                    <div className="flex-1 flex gap-1">
                      <div className="flex-1 bg-gradient-to-br from-purple-400 to-purple-600 rounded"></div>
                      <div className="flex-1 bg-gradient-to-br from-green-400 to-green-600 rounded"></div>
                    </div>
                  </div>
                  <p className="text-xs font-medium text-center">Triple Top</p>
                </button>

                {/* PiP */}
                <button
                  onClick={() => { setLayoutType('pip'); setActiveSection(null); }}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    layoutType === 'pip' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="aspect-video relative bg-gradient-to-br from-blue-400 to-blue-600 rounded mb-2">
                    <div className="absolute bottom-1 right-1 w-1/3 h-1/3 bg-gradient-to-br from-purple-400 to-purple-600 rounded border-2 border-white"></div>
                  </div>
                  <p className="text-xs font-medium text-center">PiP</p>
                </button>
              </div>

              <div className="mt-3 pt-3 border-t border-gray-200">
                <p className="text-xs text-gray-500 text-center">
                  Current: <span className="font-medium text-gray-700">{layoutType}</span>
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Chart Type Button */}
      <div className="relative">
        <button
          onClick={() => toggleSection('chartTypes')}
          className={`w-12 h-12 rounded-lg flex flex-col items-center justify-center transition-all ${
            activeSection === 'chartTypes'
              ? 'text-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
          title="Chart Types"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          <span className="text-[10px] mt-1">Type</span>
        </button>

        {/* Chart Types Dropdown */}
        {activeSection === 'chartTypes' && (
          <div className="absolute left-16 top-0 ml-2 w-48 bg-white rounded-lg shadow-2xl border border-gray-200 z-50">
            <div className="p-2">
              <div className="text-xs font-semibold text-gray-500 px-3 py-2 mb-1">Chart Type</div>
              
              <button
                onClick={() => { setChartType('candlestick'); setActiveSection(null); }}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                  settings.chartType === 'candlestick' ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                <span className="text-sm font-medium">Candlestick</span>
                {settings.chartType === 'candlestick' && (
                  <svg className="w-4 h-4 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </button>

              <button
                onClick={() => { 
                  console.log('🖱️ Sidebar: Line Chart button clicked'); 
                  setChartType('line'); 
                  setActiveSection(null); 
                  console.log('✅ Sidebar: Chart type set to line');
                }}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                  settings.chartType === 'line' ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                </svg>
                <span className="text-sm font-medium">Line Chart</span>
                {settings.chartType === 'line' && (
                  <svg className="w-4 h-4 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </button>

            </div>
          </div>
        )}
      </div>

      {/* Indicators Button */}
      <div className="relative">
        <button
          onClick={() => toggleSection('indicators')}
          className={`w-12 h-12 rounded-lg flex flex-col items-center justify-center transition-all ${
            activeSection === 'indicators'
              ? 'text-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
          title="Technical Indicators"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
          </svg>
          <span className="text-[10px] mt-1">Indicators</span>
        </button>

        {/* Indicators Dropdown */}
        {activeSection === 'indicators' && (
          <div className="absolute left-16 top-0 ml-2 w-80 bg-white rounded-lg shadow-2xl border border-gray-200 z-50">
            <div className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-900">Technical Indicators</h3>
                <button
                  onClick={() => setActiveSection(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-3">
                {/* EMA 20 */}
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">EMA 20</p>
                      <p className="text-xs text-gray-500">20-period Exponential Moving Average</p>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleIndicator('ema20')}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      settings.indicators.ema20 ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        settings.indicators.ema20 ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                {/* EMA 200 */}
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">EMA 200</p>
                      <p className="text-xs text-gray-500">200-period Exponential Moving Average</p>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleIndicator('ema200')}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      settings.indicators.ema200 ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        settings.indicators.ema200 ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                {/* RSI */}
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">RSI</p>
                      <p className="text-xs text-gray-500">Relative Strength Index (14-period)</p>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleIndicator('rsi')}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      settings.indicators.rsi ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        settings.indicators.rsi ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                {/* MACD */}
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 rounded-full bg-cyan-500"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">MACD</p>
                      <p className="text-xs text-gray-500">Moving Average Convergence Divergence</p>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleIndicator('macd')}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      settings.indicators.macd ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        settings.indicators.macd ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                {/* ATR */}
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">ATR</p>
                      <p className="text-xs text-gray-500">Average True Range (14-period)</p>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleIndicator('atr')}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      settings.indicators.atr ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        settings.indicators.atr ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                {/* SMA 50 */}
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">SMA 50</p>
                      <p className="text-xs text-gray-500">Simple Moving Average (50-period)</p>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleIndicator('sma50')}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      settings.indicators.sma50 ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        settings.indicators.sma50 ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                {/* SMA 100 */}
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 rounded-full bg-green-600"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">SMA 100</p>
                      <p className="text-xs text-gray-500">Simple Moving Average (100-period)</p>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleIndicator('sma100')}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      settings.indicators.sma100 ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        settings.indicators.sma100 ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                {/* Bollinger Bands */}
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Bollinger Bands</p>
                      <p className="text-xs text-gray-500">Price volatility bands (20-period)</p>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleIndicator('bollinger')}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      settings.indicators.bollinger ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        settings.indicators.bollinger ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                {/* Stochastic */}
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 rounded-full bg-pink-500"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Stochastic</p>
                      <p className="text-xs text-gray-500">Momentum oscillator (14,3)</p>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleIndicator('stoch')}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      settings.indicators.stoch ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        settings.indicators.stoch ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                {/* Williams %R */}
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Williams %R</p>
                      <p className="text-xs text-gray-500">Momentum indicator (14-period)</p>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleIndicator('williams')}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      settings.indicators.williams ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        settings.indicators.williams ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                {/* CCI */}
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 rounded-full bg-indigo-500"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">CCI</p>
                      <p className="text-xs text-gray-500">Commodity Channel Index (20-period)</p>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleIndicator('cci')}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      settings.indicators.cci ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        settings.indicators.cci ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                {/* OBV */}
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 rounded-full bg-teal-500"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">OBV</p>
                      <p className="text-xs text-gray-500">On-Balance Volume</p>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleIndicator('obv')}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      settings.indicators.obv ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        settings.indicators.obv ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                {/* VWAP */}
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 rounded-full bg-cyan-500"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">VWAP</p>
                      <p className="text-xs text-gray-500">Volume Weighted Average Price</p>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleIndicator('vwap')}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      settings.indicators.vwap ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        settings.indicators.vwap ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                {/* 24h Change */}
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">24h Change</p>
                      <p className="text-xs text-gray-500">24-hour price change percentage</p>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleIndicator('change24h')}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      settings.indicators.change24h ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        settings.indicators.change24h ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Active Indicators Summary */}
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Active Indicators:</span>
                  <span className="font-bold text-blue-600">
                    {Object.values(settings.indicators).filter(Boolean).length} / 14
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Divider */}
      <div className="w-8 h-px bg-gray-300 my-2"></div>

      {/* Fullscreen Button */}
      <button
        onClick={() => {
          if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
          } else {
            document.exitFullscreen();
          }
        }}
        className="w-12 h-12 rounded-lg flex flex-col items-center justify-center text-gray-500 hover:text-gray-700 transition-all"
        title="Fullscreen"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
        </svg>
        <span className="text-[10px] mt-1">Full</span>
      </button>
    </div>
  );
};

