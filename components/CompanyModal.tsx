
import React from 'react';
import { X, Globe, Phone, MapPin, Building, ShieldCheck, TrendingUp } from 'lucide-react';
import { Company } from '../types';

interface CompanyModalProps {
  company: Company;
  onClose: () => void;
}

const CompanyModal: React.FC<CompanyModalProps> = ({ company, onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-300"
        onClick={onClose}
      ></div>
      
      <div className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in slide-in-from-bottom-8 duration-400">
        <div className="h-32 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 relative overflow-hidden">
           <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '12px 12px' }}></div>
           <button 
             onClick={onClose}
             className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors z-20"
           >
             <X className="w-5 h-5" />
           </button>
        </div>

        <div className="px-10 pb-10 -mt-12 relative">
          <div className="flex items-end space-x-6 mb-10">
            <div className="w-24 h-24 bg-white border-4 border-white rounded-2xl shadow-2xl flex items-center justify-center">
              <Building className="w-12 h-12 text-blue-600" />
            </div>
            <div className="pb-1">
              <h2 className="text-2xl font-bold text-slate-900">{company.name}</h2>
              <div className="flex items-center space-x-3 mt-1.5">
                <span className="flex items-center text-xs text-emerald-600 font-bold bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
                  <ShieldCheck className="w-3.5 h-3.5 mr-1" />
                  正常存续
                </span>
                <span className="text-sm text-slate-500 font-medium flex items-center">
                  <MapPin className="w-3.5 h-3.5 mr-1 text-slate-400" />
                  {company.province} · {company.city}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6 mb-10">
             <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
                <p className="text-[11px] text-slate-400 uppercase font-bold tracking-wider mb-1.5">产业类型</p>
                <p className="text-sm font-bold text-blue-600">{company.type}</p>
             </div>
             <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
                <p className="text-[11px] text-slate-400 uppercase font-bold tracking-wider mb-1.5">年度营收</p>
                <p className="text-sm font-bold text-slate-800">{company.revenue}</p>
             </div>
             <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
                <p className="text-[11px] text-slate-400 uppercase font-bold tracking-wider mb-1.5">成长系数</p>
                <div className="flex items-center text-emerald-600">
                  <TrendingUp className="w-4 h-4 mr-1.5" />
                  <span className="text-sm font-bold">+12.4%</span>
                </div>
             </div>
          </div>

          <div className="space-y-8">
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">企业概况</h4>
              <p className="text-[15px] text-slate-600 leading-relaxed bg-slate-50 p-6 rounded-2xl border border-slate-100">
                {company.desc} 该企业在{company.type}领域表现优异，具备强大的研发团队和完善的销售网络。目前已获得多项国家级专利认证。
              </p>
            </div>

            <div className="flex items-center justify-between pt-8 border-t border-slate-100">
               <div className="flex space-x-6">
                 <button className="flex items-center text-slate-500 hover:text-blue-600 font-semibold transition-colors text-sm">
                   <Globe className="w-4.5 h-4.5 mr-2 text-slate-400" />
                   企业官网
                 </button>
                 <button className="flex items-center text-slate-500 hover:text-blue-600 font-semibold transition-colors text-sm">
                   <Phone className="w-4.5 h-4.5 mr-2 text-slate-400" />
                   联系方式
                 </button>
               </div>
               <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl transition-all shadow-xl shadow-blue-200 active:scale-95">
                 查看完整报告
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyModal;
