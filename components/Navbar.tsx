
import React, { useState } from 'react';
import { LayoutDashboard, MessageSquareText, BookOpen, ScrollText, ChevronDown, MapPin } from 'lucide-react';
import { PageType } from '../types';
import { PROVINCES } from '../mockData';

interface NavbarProps {
  activePage: PageType;
  onPageChange: (page: PageType) => void;
  selectedProvince: string;
  onProvinceChange: (province: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activePage, onPageChange, selectedProvince, onProvinceChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const pages = [
    { id: 'cockpit', name: '驾驶舱', icon: LayoutDashboard },
    { id: 'ai', name: 'AI助手', icon: MessageSquareText },
    { id: 'knowledge', name: '知识库', icon: BookOpen },
    { id: 'policy', name: '政策库', icon: ScrollText },
  ] as const;

  return (
    <header className="h-14 flex items-center justify-between px-10 bg-white border-b border-slate-100 shrink-0 z-50">
      <div className="flex items-center space-x-4">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-600/20">
           <LayoutDashboard className="text-white w-5 h-5" />
        </div>
        <div className="flex flex-col">
          <h1 className="text-lg font-bold tracking-tight text-slate-900 leading-none">
            招商产业驾驶舱
          </h1>
          <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-1">Industrial Intelligence</span>
        </div>
      </div>

      <nav className="flex items-center bg-slate-50/80 rounded-full px-1.5 py-1 border border-slate-100/50">
        {pages.map((page) => (
          <button
            key={page.id}
            onClick={() => onPageChange(page.id)}
            className={`
              flex items-center space-x-2 px-5 py-1.5 rounded-full text-xs font-bold transition-all duration-300
              ${activePage === page.id 
                ? 'bg-white text-blue-600 shadow-sm' 
                : 'text-slate-400 hover:text-slate-600'}
            `}
          >
            <page.icon className={`w-3.5 h-3.5 ${activePage === page.id ? 'text-blue-600' : 'text-slate-400'}`} />
            <span>{page.name}</span>
          </button>
        ))}
      </nav>

      <div className="relative">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center space-x-3 bg-slate-50 px-4 py-1.5 rounded-xl border border-slate-100 hover:bg-white hover:shadow-sm transition-all"
        >
          <MapPin className="w-3.5 h-3.5 text-blue-500" />
          <span className="text-xs font-bold text-slate-600">{selectedProvince}</span>
          <ChevronDown className={`w-3.5 h-3.5 transition-transform text-slate-300 ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        {isOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)}></div>
            <div className="absolute right-0 mt-3 w-80 max-h-96 overflow-y-auto bg-white/95 backdrop-blur-xl border border-slate-100 rounded-2xl shadow-2xl p-3 z-50 grid grid-cols-3 gap-1 animate-in fade-in zoom-in-95 duration-200 origin-top-right">
              <button
                onClick={() => { onProvinceChange('全国'); setIsOpen(false); }}
                className={`text-[11px] p-2 rounded-lg hover:bg-slate-50 transition-colors text-center font-bold ${selectedProvince === '全国' ? 'bg-blue-50 text-blue-600' : 'text-slate-400'}`}
              >
                全国
              </button>
              {PROVINCES.map((p) => (
                <button
                  key={p.id}
                  onClick={() => { onProvinceChange(p.name); setIsOpen(false); }}
                  className={`text-[11px] p-2 rounded-lg hover:bg-slate-50 transition-colors text-center font-bold ${selectedProvince === p.name ? 'bg-blue-50 text-blue-600' : 'text-slate-400'}`}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </header>
  );
};

export default Navbar;
