
import React from 'react';
import { UX_COPY_DATA } from '../constants';
import { StrategyType } from '../types';

interface OnboardingMockupProps {
  strategy: StrategyType;
  onClose: () => void;
}

const OnboardingMockup: React.FC<OnboardingMockupProps> = ({ strategy, onClose }) => {
  const copy = UX_COPY_DATA[0].strategies[strategy];

  return (
    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-md mx-auto border border-[#DEE0E3] animate-in zoom-in-95 fade-in duration-300">
      <div className="relative h-48 bg-gradient-to-br from-[#3370FF] to-[#0052D9] flex items-center justify-center p-8 overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full blur-xl -ml-10 -mb-10" />
        
        <div className="relative flex flex-col items-center">
            <div className="bg-white/20 p-4 rounded-3xl backdrop-blur-md border border-white/30 shadow-inner">
                <svg viewBox="0 0 48 48" fill="none" className="w-16 h-16 text-white">
                    <path d="M24 4L28 16L40 20L28 24L24 36L20 24L8 20L20 16L24 4Z" fill="white" />
                </svg>
            </div>
            {strategy === StrategyType.EMOTIONAL && (
              <div className="mt-4 flex space-x-1">
                <div className="w-1.5 h-1.5 rounded-full bg-white animate-bounce" />
                <div className="w-1.5 h-1.5 rounded-full bg-white animate-bounce [animation-delay:0.2s]" />
              </div>
            )}
        </div>
      </div>
      
      <div className="p-8 text-center">
        <h2 className="text-xl font-bold text-[#1F2329] mb-3 leading-tight">
          {copy.zhTitle}
        </h2>
        <p className="text-[#646A73] text-sm leading-relaxed mb-6">
          {copy.zhDescription}
        </p>
        
        <div className="border-t border-[#F2F3F5] pt-5 mb-8">
          <h3 className="text-xs font-bold text-[#1F2329] mb-1 opacity-60 uppercase tracking-wide">{copy.enTitle}</h3>
          <p className="text-[#8F959E] text-xs italic leading-relaxed">
            {copy.enDescription}
          </p>
        </div>

        <div className="space-y-3">
          <button 
            onClick={onClose}
            className="w-full bg-[#3370FF] hover:bg-[#2B5EDA] text-white font-bold py-3 px-6 rounded-lg transition-all active:scale-98 shadow-lg shadow-[#3370FF4D] text-sm"
          >
            {copy.microcopy.confirm.zh}
          </button>
          <button 
            onClick={onClose}
            className="w-full bg-white border border-[#DEE0E3] hover:bg-[#F5F6F7] text-[#646A73] font-medium py-2.5 px-6 rounded-lg transition-all text-xs"
          >
            {copy.microcopy.cancel.zh}
          </button>
        </div>
      </div>
    </div>
  );
};

export default OnboardingMockup;
