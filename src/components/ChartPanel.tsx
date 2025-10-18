import React, { useEffect, useRef, useState } from 'react';
import { createChart, IChartApi, ISeriesApi, CandlestickData, LineData } from 'lightweight-charts';
import { binanceService } from '../services/binance';
import { CandleData, ChartPanelSettings } from '../types';

interface ChartPanelProps {
  panelSettings: ChartPanelSettings;
  onSettingsChange?: (_updates: Partial<ChartPanelSettings>) => void;
}

export const ChartPanel: React.FC<ChartPanelProps> = ({ panelSettings }) => {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const [candles, setCandles] = useState<CandleData[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  // Price series refs
  const candlestickSeriesRef = useRef<ISeriesApi<'Candlestick'> | null>(null);
  const lineSeriesRef = useRef<ISeriesApi<'Line'> | null>(null);
  const areaSeriesRef = useRef<ISeriesApi<'Area'> | null>(null);
  const barSeriesRef = useRef<ISeriesApi<'Bar'> | null>(null);

  // Initialize chart
  useEffect(() => {
    if (!chartContainerRef.current || isInitialized) return;

    const chart = createChart(chartContainerRef.current, {
      width: chartContainerRef.current.clientWidth || 400,
      height: chartContainerRef.current.clientHeight || 300,
      layout: {
        background: { color: '#ffffff' },
        textColor: '#333333',
      },
      grid: {
        vertLines: { color: '#e5e7eb' },
        horzLines: { color: '#e5e7eb' },
      },
      crosshair: {
        mode: 1,
      },
      rightPriceScale: {
        borderColor: '#e5e7eb',
      },
      timeScale: {
        borderColor: '#e5e7eb',
        timeVisible: true,
        secondsVisible: false,
      },
    });

    chartRef.current = chart;

    // Create initial series based on chart type
    if (panelSettings.chartType === 'candlestick') {
      candlestickSeriesRef.current = chart.addCandlestickSeries({
        upColor: '#10b981',
        downColor: '#ef4444',
        borderDownColor: '#ef4444',
        borderUpColor: '#10b981',
        wickDownColor: '#ef4444',
        wickUpColor: '#10b981',
      });
    } else if (panelSettings.chartType === 'line') {
      lineSeriesRef.current = chart.addLineSeries({
        color: '#2962FF',
        lineWidth: 2,
      });
    } else if (panelSettings.chartType === 'area') {
      areaSeriesRef.current = chart.addAreaSeries({
        topColor: 'rgba(41, 98, 255, 0.4)',
        bottomColor: 'rgba(41, 98, 255, 0.0)',
        lineColor: 'rgba(41, 98, 255, 1)',
        lineWidth: 2,
      });
    } else if (panelSettings.chartType === 'bars') {
      barSeriesRef.current = chart.addBarSeries({
        upColor: '#10b981',
        downColor: '#ef4444',
      });
    }

    setIsInitialized(true);

    // Handle resize
    const handleResize = () => {
      if (chartContainerRef.current && chart) {
        chart.applyOptions({
          width: chartContainerRef.current.clientWidth,
          height: chartContainerRef.current.clientHeight,
        });
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (chart) {
        try {
          chart.remove();
        } catch (error) {
          console.warn('Chart cleanup warning:', error);
        }
      }
    };
  }, [isInitialized, panelSettings.chartType]);

  // Load data
  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await binanceService.getHistoricalData(
          panelSettings.symbol,
          panelSettings.timeframe,
          200
        );
        setCandles(data);
      } catch (error) {
        console.error('Error loading data:', error);
      }
    };

    if (isInitialized) {
      loadData();
    }
  }, [isInitialized, panelSettings.symbol, panelSettings.timeframe]);

  // Update chart data
  useEffect(() => {
    if (!isInitialized || candles.length === 0) return;

    const activeSeries = candlestickSeriesRef.current || lineSeriesRef.current || areaSeriesRef.current || barSeriesRef.current;
    if (!activeSeries) return;

    const validCandles = candles.filter(candle =>
      !isNaN(candle.time) &&
      !isNaN(candle.open) &&
      !isNaN(candle.high) &&
      !isNaN(candle.low) &&
      !isNaN(candle.close) &&
      candle.time > 0
    );

    const sortedCandles = validCandles.sort((a, b) => a.time - b.time);

    try {
      if (panelSettings.chartType === 'candlestick' && candlestickSeriesRef.current) {
        const candlestickData: CandlestickData[] = sortedCandles.map(candle => ({
          time: candle.time as any,
          open: candle.open,
          high: candle.high,
          low: candle.low,
          close: candle.close,
        }));
        candlestickSeriesRef.current.setData(candlestickData);
      } else if (panelSettings.chartType === 'line' && lineSeriesRef.current) {
        const lineData: LineData[] = sortedCandles.map(candle => ({
          time: candle.time as any,
          value: candle.close,
        }));
        lineSeriesRef.current.setData(lineData);
      } else if (panelSettings.chartType === 'area' && areaSeriesRef.current) {
        const areaData: LineData[] = sortedCandles.map(candle => ({
          time: candle.time as any,
          value: candle.close,
        }));
        areaSeriesRef.current.setData(areaData);
      } else if (panelSettings.chartType === 'bars' && barSeriesRef.current) {
        const barData = sortedCandles.map(candle => ({
          time: candle.time as any,
          open: candle.open,
          high: candle.high,
          low: candle.low,
          close: candle.close,
        }));
        barSeriesRef.current.setData(barData);
      }

      if (chartRef.current) {
        chartRef.current.timeScale().fitContent();
      }
    } catch (error) {
      console.error('Error updating chart data:', error);
    }
  }, [candles, panelSettings.chartType, isInitialized]);

  const latestPrice = candles.length > 0 ? candles[candles.length - 1].close : 0;

  return (
    <div className="relative w-full h-full bg-white border border-gray-200 rounded-lg overflow-hidden">
      {/* Chart Header */}
      <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-white/95 to-transparent backdrop-blur-sm z-10 px-3 py-2 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-bold text-gray-900">{panelSettings.symbol}</span>
            <span className="text-xs text-gray-500">{panelSettings.timeframe}</span>
          </div>
          <div className="text-right">
            <span className="text-sm font-bold text-gray-900">${latestPrice.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Chart Container */}
      <div ref={chartContainerRef} className="w-full h-full" style={{ paddingTop: '40px' }} />
    </div>
  );
};

