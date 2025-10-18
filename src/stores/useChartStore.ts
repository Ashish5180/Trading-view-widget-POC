import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { 
  CandleData, 
  IndicatorData, 
  MACDData, 
  RSIData, 
  ATRData,
  BollingerBandsData,
  StochasticData,
  WilliamsRData,
  CCIData,
  OBVData,
  VWAPData,
  Change24hData,
  IndicatorSettings, 
  ChartSettings,
  ChartType,
  LayoutType,
  ChartPanelSettings
} from '../types';

interface ChartState {
  // Chart data
  candles: CandleData[];
  indicators: {
    ema20: IndicatorData[];
    ema200: IndicatorData[];
    rsi: RSIData[];
    macd: MACDData[];
    atr: ATRData[];
    sma50: IndicatorData[];
    sma100: IndicatorData[];
    bollinger: BollingerBandsData[];
    stoch: StochasticData[];
    williams: WilliamsRData[];
    cci: CCIData[];
    obv: OBVData[];
    vwap: VWAPData[];
    change24h: Change24hData[];
  };
  
  // Chart settings
  settings: ChartSettings;
  
  // Layout settings
  layoutType: LayoutType;
  chartPanels: ChartPanelSettings[];
  
  // Loading states
  isLoading: boolean;
  isConnected: boolean;
  error: string | null;
  
  // Actions
  setCandles: (candles: CandleData[]) => void;
  addCandle: (candle: CandleData) => void;
  updateLastCandle: (candle: CandleData) => void;
  setIndicators: (indicators: ChartState['indicators']) => void;
  updateIndicators: (newCandles: CandleData[]) => void;
  toggleIndicator: (indicator: keyof IndicatorSettings) => void;
  setSymbol: (symbol: string) => void;
  setTimeframe: (timeframe: string) => void;
  setChartType: (chartType: ChartType) => void;
  setLayoutType: (layoutType: LayoutType) => void;
  updateChartPanel: (panelId: string, updates: Partial<ChartPanelSettings>) => void;
  setLoading: (loading: boolean) => void;
  setConnected: (connected: boolean) => void;
  setError: (error: string | null) => void;
  resetChart: () => void;
  resetSettings: () => void;
}

const defaultSettings: ChartSettings = {
  symbol: 'BTCUSDT',
  timeframe: '1h',
  chartType: 'candlestick',
  indicators: {
    ema20: true,
    ema200: true,
    rsi: true,
    macd: true,
    atr: false,
    sma50: false,
    sma100: false,
    bollinger: false,
    stoch: false,
    williams: false,
    cci: false,
    obv: false,
    vwap: false,
    change24h: true,
  }
};

const defaultChartPanels: ChartPanelSettings[] = [
  {
    id: 'panel-1',
    symbol: 'BTCUSDT',
    timeframe: '1h',
    chartType: 'candlestick',
    indicators: {
      ema20: true,
      ema200: true,
      rsi: false,
      macd: false,
      atr: false,
      sma50: false,
      sma100: false,
      bollinger: false,
      stoch: false,
      williams: false,
      cci: false,
      obv: false,
      vwap: false,
      change24h: true,
    }
  },
  {
    id: 'panel-2',
    symbol: 'ETHUSDT',
    timeframe: '1h',
    chartType: 'line',
    indicators: {
      ema20: true,
      ema200: false,
      rsi: false,
      macd: false,
      atr: false,
      sma50: false,
      sma100: false,
      bollinger: false,
      stoch: false,
      williams: false,
      cci: false,
      obv: false,
      vwap: false,
      change24h: true,
    }
  },
  {
    id: 'panel-3',
    symbol: 'BNBUSDT',
    timeframe: '30m',
    chartType: 'candlestick',
    indicators: {
      ema20: true,
      ema200: false,
      rsi: true,
      macd: false,
      atr: false,
      sma50: false,
      sma100: false,
      bollinger: false,
      stoch: false,
      williams: false,
      cci: false,
      obv: false,
      vwap: false,
      change24h: true,
    }
  },
  {
    id: 'panel-4',
    symbol: 'ADAUSDT',
    timeframe: '1h',
    chartType: 'line',
    indicators: {
      ema20: false,
      ema200: false,
      rsi: false,
      macd: true,
      atr: false,
      sma50: false,
      sma100: false,
      bollinger: false,
      stoch: false,
      williams: false,
      cci: false,
      obv: false,
      vwap: false,
      change24h: true,
    }
  },
];

export const useChartStore = create<ChartState>()(
  persist(
    (set) => ({
      // Initial state
      candles: [],
      indicators: {
        ema20: [],
        ema200: [],
        rsi: [],
        macd: [],
        atr: [],
        sma50: [],
        sma100: [],
        bollinger: [],
        stoch: [],
        williams: [],
        cci: [],
        obv: [],
        vwap: [],
        change24h: [],
      },
      settings: defaultSettings,
      layoutType: 'single',
      chartPanels: defaultChartPanels,
      isLoading: false,
      isConnected: false,
      error: null,

      // Actions
      setCandles: (candles) => set({ candles }),
      
      addCandle: (candle) => set((state) => ({
        candles: [...state.candles, candle]
      })),
      
      updateLastCandle: (candle) => set((state) => ({
        candles: state.candles.length > 0 
          ? [...state.candles.slice(0, -1), candle]
          : [candle]
      })),
      
      setIndicators: (indicators) => set({ indicators }),
      
      updateIndicators: (newCandles) => {
        // This will be called from components that import the indicator calculation functions
        // The actual calculation will happen in the component to avoid circular dependencies
        set(() => ({
          candles: newCandles
        }));
      },
      
      toggleIndicator: (indicator) => {
        console.log('💾 ChartStore: Toggling indicator', indicator);
        set((state) => ({
          settings: {
            ...state.settings,
            indicators: {
              ...state.settings.indicators,
              [indicator]: !state.settings.indicators[indicator]
            }
          }
        }));
      },
      
      setSymbol: (symbol) => {
        console.log('💾 ChartStore: Setting symbol to', symbol);
        set((state) => ({
          settings: {
            ...state.settings,
            symbol
          }
        }));
      },
      
      setTimeframe: (timeframe) => {
        console.log('💾 ChartStore: Setting timeframe to', timeframe);
        set((state) => ({
          settings: {
            ...state.settings,
            timeframe
          }
        }));
      },
      
      setChartType: (chartType) => {
        console.log('💾 ChartStore: Setting chartType to', chartType);
        set((state) => ({
          settings: {
            ...state.settings,
            chartType
          }
        }));
      },
      
      setLayoutType: (layoutType) => set({ layoutType }),
      
      updateChartPanel: (panelId, updates) => set((state) => ({
        chartPanels: state.chartPanels.map(panel =>
          panel.id === panelId ? { ...panel, ...updates } : panel
        )
      })),
      
      setLoading: (isLoading) => set({ isLoading }),
      
      setConnected: (isConnected) => set({ isConnected }),
      
      setError: (error) => set({ error }),
      
      resetChart: () => set({
        candles: [],
        indicators: {
          ema20: [],
          ema200: [],
          rsi: [],
          macd: [],
          atr: [],
          sma50: [],
          sma100: [],
          bollinger: [],
          stoch: [],
          williams: [],
          cci: [],
          obv: [],
          vwap: [],
          change24h: [],
        },
        isLoading: false,
        isConnected: false,
        error: null,
      }),
      
  resetSettings: () => {
    console.log('💾 ChartStore: Resetting settings to defaults');
    set(() => ({
      settings: defaultSettings,
      layoutType: 'single',
      chartPanels: defaultChartPanels
    }));
  },
    }),
    {
      name: 'tradingview-chart-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        settings: state.settings,
        layoutType: state.layoutType,
        chartPanels: state.chartPanels
      }),
  onRehydrateStorage: () => (_state) => {
    if (_state) {
      console.log('💾 ChartStore: State rehydrated from localStorage', {
        symbol: _state.settings.symbol,
        timeframe: _state.settings.timeframe,
        chartType: _state.settings.chartType,
        indicators: _state.settings.indicators,
        layoutType: _state.layoutType
      });
    }
  },
    }
  )
);

// Selectors for better performance
export const selectCandles = (state: ChartState) => state.candles;
export const selectIndicators = (state: ChartState) => state.indicators;
export const selectSettings = (state: ChartState) => state.settings;
export const selectIsLoading = (state: ChartState) => state.isLoading;
export const selectIsConnected = (state: ChartState) => state.isConnected;
export const selectError = (state: ChartState) => state.error;
