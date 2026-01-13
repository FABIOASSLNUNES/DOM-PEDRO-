
import React from 'react';
import { MetricData } from '../types';

interface Props {
  metric: Partial<MetricData>;
  isIceVariant?: boolean;
}

const MetricCard: React.FC<Props> = ({ metric, isIceVariant = false }) => {
  return (
    <div className={`
      relative p-8 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] flex flex-col items-center justify-center text-center transition-all duration-500 overflow-hidden shadow-xl
      ${isIceVariant 
        ? 'bg-white border border-sky-50 hover:border-sky-200' 
        : 'bg-sky-950 text-white border-b-4 border-sky-600'
      }
    `}>
      <p className={`text-[11px] md:text-sm font-black uppercase tracking-[0.2em] mb-4 md:mb-8 ${isIceVariant ? 'text-sky-400' : 'text-sky-400'}`}>
        {metric.label}
      </p>
      
      <h3 className={`text-2xl md:text-5xl font-black tracking-tighter leading-none ${isIceVariant ? 'text-sky-950' : 'text-white'}`}>
        {metric.value}
      </h3>
      
      <div className={`
        mt-6 md:mt-10 h-[3px] rounded-full w-12 md:w-20
        ${isIceVariant ? 'bg-sky-100' : 'bg-white/10'}
        transition-all duration-700
      `}></div>
    </div>
  );
};

export default MetricCard;
