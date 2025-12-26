
import React from 'react';
import { UX_COPY_DATA } from '../constants';
import { StrategyType } from '../types';

interface ErrorStateMockupProps {
  strategy: StrategyType;
  onRetry: () => void;
}

const ErrorStateMockup: React.FC<ErrorStateMockupProps> = ({ strategy, onRetry }) => {
  const copy = UX_COPY_DATA[2].strategies[strategy];

  return (
    <div className="bg-[#FFF8F8] border border-[#FF4D4F1A] rounded-xl p-6 max-w-lg mx-auto animate-in slide-in-from-top-2 duration-300 shadow-sm">
      <div className="flex items-start space-x-4">
        <div className="mt-1 bg-[#FF4D4F1A] p-2.5 rounded-xl">
          <svg viewBox="0 0 24 24" fill="none" stroke="#FF4D4F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
        </div>
        
        <div className="flex-1">
          <h4 className="text-sm font-bold text-[#1F2329] mb-1.5 leading-tight">{copy.zhTitle}</h4>
          <p className="text-xs text-[#646A73] leading-relaxed mb-5">{copy.zhDescription}</p>
          
          <div className="flex items-center space-x-5">
            <button 
                onClick={onRetry}
                className="text-xs font-bold text-[#3370FF] hover:text-[#2B5EDA] transition-colors flex items-center space-x-1.5"
            >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3">
                    <path d="M23 4v6h-6"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
                </svg>
                <span>{copy.microcopy.confirm.zh}</span>
            </button>
            <button className="text-xs text-[#8F959E] hover:text-[#646A73] transition-colors font-medium">
              {copy.microcopy.cancel.zh}
            </button>
          </div>

          <div className="mt-6 pt-5 border-t border-[#FF4D4F0D] flex flex-col space-y-1.5">
             <span className="text-[10px] text-[#8F959E] font-bold uppercase tracking-widest">Global English Context</span>
             <p className="text-[11px] text-[#FF4D4F] opacity-70 italic font-medium leading-normal">
                {copy.enTitle}<br/>
                {copy.enDescription}
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ErrorStateMockup;
