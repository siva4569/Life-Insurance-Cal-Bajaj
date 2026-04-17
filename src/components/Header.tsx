import React from 'react';
import { Shield } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white border-b-[3px] border-ippb-blue sticky top-0 z-50 shadow-[0_2px_10px_rgba(0,0,0,0.05)]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-10 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Left: Placeholder for IPPB Logo */}
        <div className="w-[80px] sm:w-[140px] h-8 sm:h-10 bg-[#EEE] border border-dashed border-[#CCC] rounded flex items-center justify-center text-[8px] sm:text-[10px] text-[#999] font-bold text-center shrink-0">
          <span className="hidden sm:inline">INDIA POST PAYMENTS BANK</span>
          <span className="sm:hidden">IPPB</span>
        </div>

        {/* Center Title */}
        <div className="text-center flex-1">
          <h1 className="text-sm sm:text-[22px] font-bold text-ippb-blue uppercase tracking-[0.2px] sm:tracking-[0.5px] leading-tight sm:leading-normal">
            Life Insurance Estimator
          </h1>
        </div>

        {/* Right: Placeholder for Bajaj Allianz Logo */}
        <div className="w-[80px] sm:w-[140px] h-8 sm:h-10 bg-[#EEE] border border-dashed border-[#CCC] rounded flex items-center justify-center text-[8px] sm:text-[10px] text-[#999] font-bold text-center shrink-0">
          <span className="hidden sm:inline">BAJAJ ALLIANZ LIFE</span>
          <span className="sm:hidden">BAJAJ</span>
        </div>
      </div>
    </header>
  );
};
