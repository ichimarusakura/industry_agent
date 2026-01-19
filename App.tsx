
import React, { useState, useMemo, useEffect } from 'react';
import Navbar from './components/Navbar';
import MapContainer from './components/MapContainer';
import IndustryTabs from './components/IndustryTabs';
import StatsPanel from './components/StatsPanel';
import CompanyModal from './components/CompanyModal';
import AIModule from './components/AIModule';
import KnowledgeModule from './components/KnowledgeModule';
import PolicyModule from './components/PolicyModule';
import { IndustryType, Company, PageType, ProvinceData } from './types';
import { getMockData, INDUSTRIES } from './mockData';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageType>('cockpit');
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryType>('服装纺织');
  const [selectedProvince, setSelectedProvince] = useState<string>('全国');
  const [hoverProvince, setHoverProvince] = useState<string | null>(null);
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const dashboardData: ProvinceData = useMemo(() => {
    return getMockData(selectedProvince, selectedIndustry);
  }, [selectedProvince, selectedIndustry]);

  useEffect(() => {
    setIsRefreshing(true);
    const timer = setTimeout(() => setIsRefreshing(false), 400);
    return () => clearTimeout(timer);
  }, [selectedProvince, selectedIndustry]);

  const handleProvinceSelect = (provinceName: string) => {
    setSelectedProvince(provinceName);
  };

  const renderModule = () => {
    switch (currentPage) {
      case 'cockpit':
        return (
          <main className="flex-1 flex overflow-hidden relative px-6 py-6 gap-8">
            {/* Left Stats Column */}
            <div className="w-[340px] z-10 space-y-6 flex flex-col pointer-events-none animate-slide-left">
              <div className={`pointer-events-auto transition-all duration-300 ${isRefreshing ? 'data-refresh' : ''}`}>
                 <StatsPanel.TopCities data={dashboardData.topCities} industry={selectedIndustry} />
              </div>
              <div className={`pointer-events-auto transition-all duration-300 ${isRefreshing ? 'data-refresh' : ''}`}>
                 <StatsPanel.RadarMetrics data={dashboardData.radar} province={selectedProvince} />
              </div>
            </div>

            {/* Center Content */}
            <div className="flex-1 relative flex flex-col bg-white/40 rounded-[2.5rem] border border-slate-100/50 shadow-inner">
              <div className="z-20 pt-6 flex justify-center pointer-events-none animate-slide-top">
                 <div className="pointer-events-auto">
                   <IndustryTabs 
                      selected={selectedIndustry} 
                      onSelect={setSelectedIndustry} 
                      items={INDUSTRIES}
                   />
                 </div>
              </div>
              <div className="flex-1 z-0 animate-fade-scale flex items-center justify-center p-12">
                 <MapContainer 
                   selectedProvince={selectedProvince} 
                   onProvinceSelect={handleProvinceSelect}
                   onProvinceHover={setHoverProvince}
                 />
              </div>
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 bg-white/90 backdrop-blur-xl px-8 py-3 rounded-full border border-slate-100 text-sm text-slate-500 shadow-xl shadow-slate-200/40 animate-slide-top flex items-center space-x-4">
                <div className="flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-2"></span>
                  区域: <span className="text-slate-900 font-bold ml-1">{selectedProvince}</span>
                </div>
                <div className="w-px h-3 bg-slate-200"></div>
                <div className="flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 mr-2"></span>
                  产业: <span className="text-slate-900 font-bold ml-1">{selectedIndustry}</span>
                </div>
              </div>
            </div>

            {/* Right Stats Column */}
            <div className="w-[360px] z-10 space-y-6 flex flex-col pointer-events-none animate-slide-right">
              <div className={`pointer-events-auto transition-all duration-300 ${isRefreshing ? 'data-refresh' : ''}`}>
                <StatsPanel.Distribution data={dashboardData.distribution} industry={selectedIndustry} />
              </div>
              <div className={`pointer-events-auto flex-1 flex flex-col min-h-0 transition-all duration-300 ${isRefreshing ? 'data-refresh' : ''}`}>
                <StatsPanel.CompanyList 
                  companies={dashboardData.companies} 
                  onCompanyClick={setSelectedCompany} 
                />
              </div>
            </div>
          </main>
        );
      case 'ai':
        return <AIModule />;
      case 'knowledge':
        return <KnowledgeModule />;
      case 'policy':
        return <PolicyModule />;
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#fcfcfd] text-slate-800 select-none overflow-hidden">
      <div className="animate-slide-top">
        <Navbar 
          activePage={currentPage} 
          onPageChange={setCurrentPage}
          selectedProvince={selectedProvince}
          onProvinceChange={setSelectedProvince}
        />
      </div>
      {renderModule()}
      {selectedCompany && (
        <CompanyModal 
          company={selectedCompany} 
          onClose={() => setSelectedCompany(null)} 
        />
      )}
    </div>
  );
};

export default App;
