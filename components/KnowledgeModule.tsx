
import React, { useState } from 'react';
import { Database, FileText, Search, Folder, ChevronRight, Download, Filter } from 'lucide-react';
import { KNOWLEDGE_DOCS } from '../mockData';

const KnowledgeModule: React.FC = () => {
  const categories = ['全部资料', '产业链图谱', '行业研究报告', '园区分析', '招商手册'];
  const [activeCat, setActiveCat] = useState('全部资料');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDocs = KNOWLEDGE_DOCS.filter(d => 
    (activeCat === '全部资料' || d.cat === activeCat) &&
    d.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex-1 flex overflow-hidden p-6 gap-8 animate-fade-scale">
      {/* Sidebar Navigation */}
      <div className="w-64 flex flex-col space-y-6">
        <div className="bg-white/80 rounded-3xl p-6 border border-slate-100 shadow-sm">
          <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6">分类库</h3>
          <nav className="space-y-1">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCat(cat)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-bold transition-all ${activeCat === cat ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'text-slate-500 hover:bg-slate-50'}`}
              >
                <div className="flex items-center space-x-3">
                  <Folder className={`w-4 h-4 ${activeCat === cat ? 'text-white' : 'text-slate-300'}`} />
                  <span>{cat}</span>
                </div>
                {activeCat !== cat && <ChevronRight className="w-3 h-3 text-slate-200" />}
              </button>
            ))}
          </nav>
        </div>

        <div className="bg-blue-600 rounded-3xl p-6 text-white shadow-xl shadow-blue-200 relative overflow-hidden group">
           <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12 transition-transform group-hover:scale-150 duration-700"></div>
           <h4 className="text-sm font-black mb-2 relative z-10">需要深度报告？</h4>
           <p className="text-[10px] text-blue-100 leading-relaxed relative z-10 font-medium">我们的AI可以为您生成定制化的产业分析报告。</p>
           <button className="mt-4 px-4 py-2 bg-white text-blue-600 rounded-xl text-[10px] font-black uppercase tracking-wider relative z-10 shadow-sm">立即申请</button>
        </div>
      </div>

      {/* Main Grid Area */}
      <div className="flex-1 flex flex-col space-y-6">
        <div className="flex items-center justify-between bg-white/80 backdrop-blur p-4 rounded-3xl border border-slate-100 shadow-sm">
           <div className="flex-1 max-w-md relative">
              <Search className="absolute left-4 top-3 w-4 h-4 text-slate-300" />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜索文档名称、关键词..." 
                className="w-full bg-slate-50 border-none rounded-2xl py-2.5 pl-11 pr-4 text-xs font-medium focus:ring-2 focus:ring-blue-100 transition-all"
              />
           </div>
           <div className="flex items-center space-x-3">
              <button className="flex items-center space-x-2 px-4 py-2 text-xs font-bold text-slate-500 bg-slate-50 rounded-xl hover:bg-slate-100 transition-all">
                <Filter className="w-4 h-4" />
                <span>高级筛选</span>
              </button>
              <button className="px-6 py-2 bg-blue-600 text-white text-xs font-bold rounded-xl shadow-lg shadow-blue-100 transition-all hover:bg-blue-700 active:scale-95">上传文档</button>
           </div>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {filteredDocs.length > 0 ? (
            <div className="grid grid-cols-3 gap-6 pb-6">
              {filteredDocs.map((doc, idx) => (
                <div key={doc.id} className="group bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-slate-200/50 hover:-translate-y-1.5 transition-all duration-500 animate-in fade-in slide-in-from-bottom-4" style={{ animationDelay: `${idx * 100}ms` }}>
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-500">
                    <FileText className="w-6 h-6 text-slate-300 group-hover:text-white transition-colors" />
                  </div>
                  <h5 className="text-sm font-black text-slate-800 mb-2 leading-snug group-hover:text-blue-600 transition-colors truncate">{doc.name}</h5>
                  <div className="flex items-center space-x-3 text-[10px] text-slate-400 font-bold mb-6">
                     <span className="bg-slate-50 px-2 py-0.5 rounded border border-slate-100">{doc.type}</span>
                     <span>{doc.size}</span>
                     <span>{doc.date}</span>
                  </div>
                  <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
                    <span className="text-[10px] text-slate-300 font-black uppercase tracking-widest">{doc.cat}</span>
                    <button className="p-2 text-slate-300 hover:text-blue-600 transition-colors">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-slate-300 space-y-4">
              <Database className="w-12 h-12 opacity-10" />
              <p className="text-xs font-black uppercase tracking-widest">暂无相关文档资料</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default KnowledgeModule;
