
import React from 'react';

const LarkHeader: React.FC = () => {
  return (
    <header className="h-12 bg-[#3370FF] flex items-center justify-between px-4 z-50 shadow-sm">
      <div className="flex items-center space-x-4">
        <div className="w-8 h-8 flex items-center justify-center bg-white rounded-lg">
          <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#3370FF]" fill="currentColor">
            <path d="M12 2L4 7v10l8 5 8-5V7l-8-5z" />
          </svg>
        </div>
        <span className="text-white font-semibold tracking-tight">Lark AI Meeting</span>
      </div>
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 rounded-full bg-white/20 border border-white/30" />
      </div>
    </header>
  );
};

export default LarkHeader;
