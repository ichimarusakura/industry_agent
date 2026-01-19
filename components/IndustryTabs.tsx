
import React from 'react';
import { IndustryType } from '../types';

interface IndustryTabsProps {
  selected: IndustryType;
  onSelect: (type: IndustryType) => void;
  items: IndustryType[];
}

const IndustryTabs: React.FC<IndustryTabsProps> = ({ selected, onSelect, items }) => {
  return (
    <div className="flex bg-white/60 backdrop-blur-xl border border-slate-100 p-1.5 rounded-full shadow-2xl shadow-slate-200/50">
      {items.map((item) => (
        <button
          key={item}
          onClick={() => onSelect(item)}
          className={`
            px-8 py-2 rounded-full text-xs font-black tracking-wide transition-all duration-500 relative overflow-hidden
            ${selected === item 
              ? 'text-white' 
              : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'}
          `}
        >
          {selected === item && (
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-500 animate-in fade-in zoom-in-95 duration-500"></div>
          )}
          <span className="relative z-10">{item}</span>
        </button>
      ))}
    </div>
  );
};

export default IndustryTabs;
