import { TradingViewHeader } from './components/TradingViewHeader';
import { SymbolSelector } from './components/SymbolSelector';
import { ChartLayout } from './components/ChartLayout';
import { Sidebar } from './components/Sidebar';
import { ErrorBoundary } from './components/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
      <div className="h-screen bg-white flex flex-col overflow-hidden">
        {/* Header */}
        <TradingViewHeader />
        
        {/* Main Content with Sidebar */}
        <div className="flex-1 flex overflow-hidden">
          {/* Left Sidebar */}
          <Sidebar />
          
          {/* Chart Area */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Symbol and Timeframe Selector */}
            <SymbolSelector />
            
            {/* Chart Layout - Renders different layouts based on user selection */}
            <div className="flex-1 overflow-hidden">
              <ChartLayout />
            </div>
          </div>
        </div>
      </div>
    </ErrorBoundary>
  );
}

export default App;