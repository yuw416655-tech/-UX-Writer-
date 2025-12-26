
import React from 'react';
import { UX_COPY_DATA } from '../constants';
import { StrategyType } from '../types';

interface EmptyStateMockupProps {
  strategy: StrategyType;
}

const EmptyStateMockup: React.FC<EmptyStateMockupProps> = ({ strategy }) => {
  const copy = UX_COPY_DATA[1].strategies[strategy];

  return (
    <div className="bg-white rounded-xl p-12 text-center border border-[#DEE0E3] animate-in fade-in duration-500 max-w-2xl mx-auto shadow-sm">
      <div className="mb-8 relative inline-block">
        <div className="w-24 h-24 bg-[#F5F6F7] rounded-full flex items-center justify-center mx-auto mb-4 relative z-10">
          <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12 text-[#BBBFCD]">
            <rect x="12" y="16" width="40" height="32" rx="4" stroke="currentColor" strokeWidth="3" />
            <path d="M20 28H44M20 36H36" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <circle cx="50" cy="14" r="6" fill="#3370FF22" stroke="#3370FF" strokeWidth="2" strokeDasharray="4 2" />
          </svg>
        </div>
        <div className="absolute inset-0 bg-[#3370FF] blur-3xl opacity-10 rounded-full" />
      </div>

      <h3 className="text-lg font-bold text-[#1F2329] mb-2">{copy.zhTitle}</h3>
      <p className="text-[#646A73] text-sm mb-8 max-w-sm mx-auto leading-relaxed">
        {copy.zhDescription}
      </p>

      <div className="flex flex-col items-center space-y-4">
        <button className="bg-[#3370FF] hover:bg-[#2B5EDA] text-white px-8 py-2.5 rounded-lg text-sm font-bold transition-all flex items-center space-x-2 shadow-md shadow-blue-100">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="3" />
            </svg>
            <span>{copy.microcopy.confirm.zh}</span>
        </button>
        
        <button className="text-xs text-[#646A73] hover:text-[#3370FF] transition-colors font-medium">
          {copy.microcopy.cancel.zh}
        </button>
      </div>
      
      <div className="mt-12 pt-6 border-t border-[#F2F3F5] text-center">
        <span className="text-[10px] text-[#8F959E] font-bold uppercase tracking-widest block mb-2">English Context</span>
        <p className="text-xs text-[#8F959E] italic">
           {copy.enTitle} — {copy.enDescription}
        </p>
      </div>
    </div>
  );
};

export default EmptyStateMockup;
