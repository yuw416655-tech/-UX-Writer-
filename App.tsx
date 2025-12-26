
import React, { useState } from 'react';
import { ViewState, StrategyType } from './types';
import { Icons, UX_COPY_DATA, STRATEGY_LABELS } from './constants';
import Sidebar from './components/Sidebar';
import LarkHeader from './components/LarkHeader';
import OnboardingMockup from './components/OnboardingMockup';
import EmptyStateMockup from './components/EmptyStateMockup';
import ErrorStateMockup from './components/ErrorStateMockup';
import UXTable from './components/UXTable';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewState>(ViewState.DOCUMENTATION);
  const [activeStrategy, setActiveStrategy] = useState<StrategyType>(StrategyType.EFFICIENCY);

  const renderContent = () => {
    switch (activeView) {
      case ViewState.ONBOARDING:
        return <OnboardingMockup 
          strategy={activeStrategy} 
          onClose={() => setActiveView(ViewState.DOCUMENTATION)} 
        />;
      case ViewState.EMPTY_STATE:
        return <EmptyStateMockup strategy={activeStrategy} />;
      case ViewState.ERROR_STATE:
        return <ErrorStateMockup 
          strategy={activeStrategy} 
          onRetry={() => alert('Retrying with strategy: ' + activeStrategy)} 
        />;
      case ViewState.DOCUMENTATION:
      default:
        return <UXTable data={UX_COPY_DATA} activeStrategy={activeStrategy} />;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#F5F6F7] text-[#1F2329] overflow-hidden font-sans">
      <LarkHeader />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar activeView={activeView} onViewChange={setActiveView} />
        <div className="flex-1 flex flex-col overflow-hidden relative">
          
          {/* Strategy Selector Bar */}
          <div className="bg-white border-b border-[#DEE0E3] px-8 py-3 flex items-center justify-between z-10">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-[#646A73] uppercase tracking-widest">Strategy</span>
              <div className="flex bg-[#F5F6F7] p-1 rounded-lg">
                {(Object.keys(STRATEGY_LABELS) as StrategyType[]).map((key) => (
                  <button
                    key={key}
                    onClick={() => setActiveStrategy(key)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                      activeStrategy === key
                        ? 'bg-white shadow-sm text-[#3370FF]'
                        : 'text-[#646A73] hover:text-[#1F2329]'
                    }`}
                  >
                    {STRATEGY_LABELS[key].split('：')[1].split('(')[0]}
                  </button>
                ))}
              </div>
            </div>
            <div className="text-xs text-[#8F959E]">
              高级 UX Writer 工作站
            </div>
          </div>

          <main className="flex-1 relative overflow-auto p-4 md:p-8 flex items-center justify-center bg-[#F9FAFB]">
            <div className="w-full max-w-5xl">
              {renderContent()}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default App;
