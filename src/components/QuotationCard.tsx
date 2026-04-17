import React from 'react';
import { FormState } from '../types';
import { motion } from 'motion/react';
import { Download, CheckCircle, Info, User, Target, Clock, Zap } from 'lucide-react';

interface QuotationCardProps {
  data: FormState & { calculatedAge: number; premium: number };
}

export const QuotationCard: React.FC<QuotationCardProps> = ({ data }) => {
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const planLabels: Record<string, string> = {
    regular: 'Smart Protect (Regular)',
    '10pay': 'Smart Protect (10 Pay)',
    till60: 'Smart Protect (Till 60)',
  };

  return (
    <div className="flex flex-col gap-5">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-ippb-blue to-[#002D6F] text-white rounded-xl p-[30px] shadow-[0_10px_25px_rgba(0,58,143,0.3)] relative overflow-hidden after:content-[''] after:absolute after:-top-[50px] after:-right-[50px] after:w-[150px] after:h-[150px] after:bg-white/5 after:rounded-full"
      >
        <div className="border-b border-white/20 pb-[15px] mb-5">
          <h2 className="text-lg opacity-90 font-sans">
            Insurance Quotation <span className="text-ippb-orange">•</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-y-[15px] mb-[25px]">
          <div className="flex flex-col">
            <span className="text-[11px] uppercase opacity-70 mb-1 font-bold">Customer Name</span>
            <span className="text-base font-semibold">{data.customerName}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] uppercase opacity-70 mb-1 font-bold">Calculated Age</span>
            <span className="text-base font-semibold">{data.calculatedAge} Years</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] uppercase opacity-70 mb-1 font-bold">Sum Assured</span>
            <span className="text-base font-semibold">{formatCurrency(data.coverage === '50L' ? 5000000 : 10000000)}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] uppercase opacity-70 mb-1 font-bold">Plan Name</span>
            <span className="text-base font-semibold">{planLabels[data.plan]}</span>
          </div>
        </div>

        <div className="bg-white text-ippb-blue rounded-[10px] p-5 text-center border-l-[6px] border-ippb-orange">
          <div className="text-[12px] text-[#64748B] mb-[5px] font-bold uppercase">Estimated Yearly Premium</div>
          <div className="text-[32px] font-extrabold">{formatCurrency(data.premium)}</div>
          <div className="text-sm text-[#64748B] mt-1 font-sans">
            Approx. {formatCurrency(Math.round(data.premium / 12))} / month
          </div>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-[#FEF9C3] border border-[#FEF08A] p-[15px] rounded-lg text-[13px] text-[#854D0E]"
      >
        <strong>Note:</strong> Premium calculated for age {data.calculatedAge}, non-smoker, healthy individual. Final premium subject to medical underwriting.
      </motion.div>
    </div>
  );
};
