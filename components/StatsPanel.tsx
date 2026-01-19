
import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Radar, RadarChart, PolarGrid, PolarAngleAxis, PieChart, Pie, Cell } from 'recharts';
import { IndustryStats, DistributionLink, RadarMetric, Company } from '../types';
import { Building2, ChevronRight, Search } from 'lucide-react';

const COLORS = ['#3b82f6', '#06b6d4', '#6366f1', '#8b5cf6', '#d946ef'];

const Card: React.FC<{ title: string; children: React.ReactNode; className?: string }> = ({ title, children, className }) => (
  <div className={`bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-xl shadow-slate-200/40 border border-slate-100/50 hover:shadow-2xl hover:shadow-blue-100 transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] ${className}`}>
    <h3 className="text-[13px] font-black text-slate-800 mb-6 flex items-center tracking-wide uppercase">
      <div className="w-1 h-3 bg-blue-500 rounded-full mr-3"></div>
      {title}
    </h3>
    {children}
  </div>
);

const TopCities: React.FC<{ data: IndustryStats[]; industry: string }> = ({ data, industry }) => (
  <Card title={`${industry}企业分布排行`}>
    <div className="h-[240px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ left: -10, right: 20 }}>
          <XAxis type="number" hide />
          <YAxis 
            dataKey="city" 
            type="category" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 600 }}
            width={70}
          />
          <Tooltip 
            cursor={{ fill: '#f1f5f9', radius: 4 }}
            contentStyle={{ backgroundColor: '#ffffff', border: 'none', borderRadius: '16px', color: '#1e293b', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}
          />
          <Bar 
            dataKey="count" 
            fill="#3b82f6" 
            radius={[0, 6, 6, 0]} 
            barSize={10}
            animationDuration={1500}
            animationBegin={300}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={index === 0 ? '#2563eb' : '#3b82f6'} fillOpacity={1 - index * 0.08} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  </Card>
);

const RadarMetrics: React.FC<{ data: RadarMetric[]; province: string }> = ({ data, province }) => (
  <Card title={`${province}产业健康分析`}>
    <div className="h-[220px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
          <PolarGrid stroke="#f1f5f9" />
          <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700 }} />
          <Radar
            name="评分"
            dataKey="A"
            stroke="#2563eb"
            fill="#3b82f6"
            fillOpacity={0.15}
            animationDuration={1500}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  </Card>
);

const Distribution: React.FC<{ data: DistributionLink[]; industry: string }> = ({ data, industry }) => (
  <Card title="产业链环节组成">
    <div className="h-[160px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={75}
            paddingAngle={6}
            dataKey="value"
            animationDuration={1500}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} cornerRadius={4} />
            ))}
          </Pie>
          <Tooltip 
             contentStyle={{ backgroundColor: '#ffffff', border: 'none', borderRadius: '16px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
    <div className="grid grid-cols-2 gap-x-6 gap-y-3 mt-4 px-2">
      {data.map((item, idx) => (
        <div key={item.name} className="flex items-center text-[11px] space-x-2.5 group/item">
           <div className="w-1.5 h-1.5 rounded-full transition-all group-hover/item:scale-150" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></div>
           <span className="text-slate-400 truncate font-bold group-hover/item:text-slate-800 transition-colors">{item.name}</span>
           <span className="text-slate-800 font-black ml-auto">{item.value}%</span>
        </div>
      ))}
    </div>
  </Card>
);

const CompanyList: React.FC<{ companies: Company[]; onCompanyClick: (c: Company) => void }> = ({ companies, onCompanyClick }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCompanies = companies.filter(company => 
    company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    company.city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Card title="重点监测名录" className="flex-1 min-h-0 flex flex-col">
      <div className="relative mb-6 group/search">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
          <Search className="h-4 w-4 text-slate-300 group-focus-within/search:text-blue-500 transition-colors" />
        </div>
        <input
          type="text"
          placeholder="快速搜索..."
          className="block w-full pl-11 pr-4 py-2.5 border border-slate-100 rounded-2xl bg-slate-50/50 text-slate-800 text-xs placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-100/50 focus:border-blue-400/50 focus:bg-white transition-all duration-300"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="flex-1 overflow-y-auto pr-1 space-y-1 custom-scrollbar">
        {filteredCompanies.length > 0 ? (
          filteredCompanies.map((company, index) => (
            <div 
              key={company.id}
              onClick={() => onCompanyClick(company)}
              style={{ animationDelay: `${index * 40}ms` }}
              className="group flex items-center justify-between p-3 rounded-2xl hover:bg-slate-50 cursor-pointer transition-all duration-300 animate-in fade-in slide-in-from-right-4"
            >
              <div className="flex items-center space-x-4 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center group-hover:bg-blue-600 transition-all duration-300">
                  <Building2 className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-slate-800 truncate group-hover:text-blue-600 transition-colors">
                    {company.name}
                  </h4>
                  <div className="flex items-center space-x-2 mt-1">
                     <span className="text-[9px] text-slate-400 font-black uppercase tracking-tighter bg-white px-2 py-0.5 rounded-full border border-slate-100 group-hover:border-blue-200 transition-colors">{company.city}</span>
                     <span className="text-[10px] text-slate-300 font-medium">· {company.type}</span>
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-200 group-hover:text-blue-500 group-hover:translate-x-1 transition-all flex-shrink-0" />
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center h-48 text-slate-400 space-y-4">
            <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center">
              <Search className="w-6 h-6 opacity-20" />
            </div>
            <span className="text-xs font-bold tracking-widest text-slate-300">无搜索结果</span>
          </div>
        )}
      </div>
    </Card>
  );
};

export default {
  TopCities,
  RadarMetrics,
  Distribution,
  CompanyList
};
