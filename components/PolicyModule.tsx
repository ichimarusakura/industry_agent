
import React, { useState } from 'react';
import { Search, Calendar, ShieldCheck, MapPin, Tag, ChevronRight, ExternalLink } from 'lucide-react';

const PolicyModule: React.FC = () => {
  const [activeLevel, setActiveLevel] = useState('国家级');
  const levels = ['国家级', '省级', '市级', '区县级'];

  const policies = [
    { title: '关于加快推动装备制造业制造业数字化转型发展的指导意见', date: '2024-03-22', region: '全国', industry: '装备制造', status: '进行中' },
    { title: '“十四五”服装纺织行业绿色低碳循环发展规划', date: '2024-03-18', region: '广东省', industry: '服装纺织', status: '已截止' },
    { title: '钢铁行业超低排放改造补助资金申请指南', date: '2024-03-10', region: '河北省', industry: '钢铁', status: '进行中' },
    { title: '先进制造业企业增值税加计抵减政策公告', date: '2024-03-05', region: '全国', industry: '通用', status: '进行中' },
    { title: '数字化车间与智能工厂认定管理办法', date: '2024-02-28', region: '江苏省', industry: '装备制造', status: '进行中' },
  ];

  return (
    <div className="flex-1 flex flex-col p-6 space-y-8 animate-fade-scale overflow-hidden">
      {/* Search Header */}
      <div className="flex flex-col space-y-6 bg-white/80 rounded-[2.5rem] p-8 border border-slate-100 shadow-sm">
        <div className="flex items-center justify-between">
           <div>
             <h2 className="text-xl font-black text-slate-900 tracking-tight">招商政策库</h2>
             <p className="text-xs text-slate-400 font-bold mt-1 uppercase tracking-widest">Global Investment Policies</p>
           </div>
           <div className="flex items-center bg-slate-50 p-1 rounded-2xl border border-slate-100">
             {levels.map(l => (
               <button 
                 key={l}
                 onClick={() => setActiveLevel(l)}
                 className={`px-6 py-2 rounded-xl text-xs font-black transition-all ${activeLevel === l ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
               >
                 {l}
               </button>
             ))}
           </div>
        </div>

        <div className="grid grid-cols-4 gap-6">
           <div className="relative group">
              <Search className="absolute left-4 top-3.5 w-4.5 h-4.5 text-slate-300 group-focus-within:text-blue-500 transition-colors" />
              <input type="text" placeholder="政策标题搜索..." className="w-full bg-slate-50 border-none rounded-2xl py-3.5 pl-12 pr-4 text-xs font-bold focus:ring-4 focus:ring-blue-100 transition-all" />
           </div>
           <div className="relative">
              <MapPin className="absolute left-4 top-3.5 w-4.5 h-4.5 text-slate-300" />
              <select className="w-full bg-slate-50 border-none rounded-2xl py-3.5 pl-12 pr-4 text-xs font-bold appearance-none text-slate-600">
                 <option>所有地区</option>
                 <option>华东地区</option>
                 <option>华南地区</option>
              </select>
           </div>
           <div className="relative">
              <Tag className="absolute left-4 top-3.5 w-4.5 h-4.5 text-slate-300" />
              <select className="w-full bg-slate-50 border-none rounded-2xl py-3.5 pl-12 pr-4 text-xs font-bold appearance-none text-slate-600">
                 <option>所有产业</option>
                 <option>服装纺织</option>
                 <option>钢铁</option>
                 <option>装备制造</option>
              </select>
           </div>
           <button className="bg-blue-600 text-white rounded-2xl font-black text-xs shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all active:scale-95">检索政策</button>
        </div>
      </div>

      {/* Results List */}
      <div className="flex-1 overflow-y-auto custom-scrollbar space-y-4 px-2 pb-4">
        {policies.map((p, idx) => (
          <div key={idx} className="group bg-white rounded-3xl p-6 border border-slate-50 shadow-sm hover:shadow-2xl hover:shadow-slate-200/50 hover:-translate-y-1 transition-all duration-500 flex items-center animate-in fade-in slide-in-from-left-4" style={{ animationDelay: `${idx * 100}ms` }}>
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mr-8 shrink-0 ${p.status === '进行中' ? 'bg-emerald-50' : 'bg-slate-50'}`}>
               <ShieldCheck className={`w-7 h-7 ${p.status === '进行中' ? 'text-emerald-500' : 'text-slate-300'}`} />
            </div>
            <div className="flex-1 min-w-0">
               <div className="flex items-center space-x-3 mb-2">
                 <span className={`text-[10px] font-black uppercase tracking-tighter px-2.5 py-1 rounded-full ${p.status === '进行中' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>{p.status}</span>
                 <span className="text-[10px] text-slate-300 font-bold flex items-center">
                   <Calendar className="w-3 h-3 mr-1" />
                   发布日期: {p.date}
                 </span>
               </div>
               <h3 className="text-base font-black text-slate-800 leading-none truncate group-hover:text-blue-600 transition-colors">{p.title}</h3>
               <div className="flex items-center space-x-6 mt-4">
                  <div className="flex items-center text-[11px] text-slate-400 font-bold">
                    <MapPin className="w-3.5 h-3.5 mr-1.5 text-slate-300" />
                    {p.region}
                  </div>
                  <div className="flex items-center text-[11px] text-slate-400 font-bold">
                    <Tag className="w-3.5 h-3.5 mr-1.5 text-slate-300" />
                    {p.industry}
                  </div>
               </div>
            </div>
            <div className="flex items-center space-x-4">
              <button className="px-6 py-2.5 bg-slate-50 text-slate-500 text-xs font-black rounded-xl hover:bg-blue-50 hover:text-blue-600 transition-all border border-slate-100 group-hover:border-blue-200">
                查看摘要
              </button>
              <button className="w-11 h-11 flex items-center justify-center bg-white border border-slate-100 text-slate-300 rounded-xl hover:text-blue-600 hover:border-blue-100 transition-all">
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
        
        <div className="pt-8 flex justify-center">
           <button className="flex items-center space-x-3 px-8 py-3 bg-white border border-slate-100 rounded-2xl text-xs font-black text-slate-400 hover:bg-slate-50 transition-all shadow-sm">
             <span>加载更多政策</span>
             <ChevronRight className="w-4 h-4" />
           </button>
        </div>
      </div>
    </div>
  );
};

export default PolicyModule;
