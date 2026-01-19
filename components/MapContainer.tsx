
import React from 'react';

interface MapContainerProps {
  selectedProvince: string;
  onProvinceSelect: (province: string) => void;
  onProvinceHover: (province: string | null) => void;
}

const PROVINCE_MAP = [
  { id: 'HLJ', x: 80, y: 10, w: 10, h: 8, name: '黑龙江' },
  { id: 'JL', x: 78, y: 19, w: 8, h: 6, name: '吉林' },
  { id: 'LN', x: 74, y: 26, w: 7, h: 6, name: '辽宁' },
  { id: 'NM', x: 35, y: 15, w: 35, h: 6, name: '内蒙古' },
  { id: 'XJ', x: 5, y: 15, w: 25, h: 18, name: '新疆' },
  { id: 'XZ', x: 5, y: 35, w: 25, h: 15, name: '西藏' },
  { id: 'QH', x: 32, y: 35, w: 12, h: 8, name: '青海' },
  { id: 'GS', x: 45, y: 30, w: 8, h: 10, name: '甘肃' },
  { id: 'NX', x: 54, y: 32, w: 4, h: 5, name: '宁夏' },
  { id: 'SX', x: 54, y: 38, w: 5, h: 8, name: '陕西' },
  { id: 'SX2', x: 60, y: 32, w: 5, h: 8, name: '山西' },
  { id: 'HB', x: 60, y: 22, w: 7, h: 8, name: '河北' },
  { id: 'BJ', x: 63, y: 24, w: 3, h: 3, name: '北京' },
  { id: 'TJ', x: 67, y: 25, w: 2, h: 2, name: '天津' },
  { id: 'SD', x: 68, y: 32, w: 8, h: 6, name: '山东' },
  { id: 'HN', x: 60, y: 41, w: 7, h: 7, name: '河南' },
  { id: 'JS', x: 73, y: 40, w: 6, h: 6, name: '江苏' },
  { id: 'AH', x: 68, y: 43, w: 6, h: 7, name: '安徽' },
  { id: 'SH', x: 79, y: 43, w: 2, h: 2, name: '上海' },
  { id: 'ZJ', x: 74, y: 48, w: 5, h: 6, name: '浙江' },
  { id: 'JX', x: 67, y: 52, w: 6, h: 8, name: '江西' },
  { id: 'FJ', x: 72, y: 56, w: 6, h: 7, name: '福建' },
  { id: 'GD', x: 65, y: 65, w: 10, h: 6, name: '广东' },
  { id: 'GX', x: 54, y: 65, w: 10, h: 6, name: '广西' },
  { id: 'HA', x: 57, y: 74, w: 4, h: 3, name: '海南' },
  { id: 'YN', x: 38, y: 62, w: 10, h: 10, name: '云南' },
  { id: 'GZ', x: 49, y: 58, w: 8, h: 6, name: '贵州' },
  { id: 'SC', x: 40, y: 45, w: 12, h: 12, name: '四川' },
  { id: 'CQ', x: 52, y: 50, w: 4, h: 4, name: '重庆' },
  { id: 'HUB', x: 60, y: 50, w: 8, h: 6, name: '湖北' },
  { id: 'HUN', x: 59, y: 57, w: 7, h: 7, name: '湖南' },
  { id: 'TW', x: 80, y: 62, w: 3, h: 6, name: '台湾' },
];

const MapContainer: React.FC<MapContainerProps> = ({ selectedProvince, onProvinceSelect, onProvinceHover }) => {
  return (
    <div className="w-full h-full flex items-center justify-center relative">
      <div className="absolute inset-0 opacity-20 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#3b82f6 1px, transparent 1px)', backgroundSize: '48px 48px' }}></div>
      
      <svg viewBox="0 0 100 80" className="w-full h-full drop-shadow-2xl">
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="1" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {PROVINCE_MAP.map((p) => {
          const isSelected = selectedProvince === p.name;
          return (
            <g 
              key={p.id} 
              className="cursor-pointer group transition-all duration-500 ease-out"
              onClick={() => onProvinceSelect(p.name)}
              onMouseEnter={() => onProvinceHover(p.name)}
              onMouseLeave={() => onProvinceHover(null)}
            >
              <rect
                x={p.x}
                y={p.y}
                width={p.w}
                height={p.h}
                rx="2"
                fill={isSelected ? '#3b82f6' : '#ffffff'}
                stroke={isSelected ? '#2563eb' : '#f1f5f9'}
                strokeWidth={isSelected ? '0.4' : '0.15'}
                className={`transition-all duration-300 group-hover:fill-slate-50 group-hover:stroke-blue-200 ${isSelected ? '' : 'group-hover:-translate-y-1'}`}
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                filter={isSelected ? 'url(#glow)' : 'none'}
              />
              <text
                x={p.x + p.w / 2}
                y={p.y + p.h / 2}
                textAnchor="middle"
                dominantBaseline="middle"
                className={`text-[2.2px] font-black pointer-events-none transition-all duration-300 ${isSelected ? 'fill-white scale-110' : 'fill-slate-300 group-hover:fill-slate-600'}`}
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              >
                {p.name}
              </text>
              
              {isSelected && (
                 <circle 
                   cx={p.x + p.w/2} 
                   cy={p.y + p.h/2} 
                   r="0" 
                   className="animate-[ping_2.5s_cubic-bezier(0,0,0.2,1)_infinite] pointer-events-none" 
                   fill="transparent" 
                   stroke="#3b82f6" 
                   strokeWidth="0.1"
                 >
                   <animate attributeName="r" from="0" to={Math.max(p.w, p.h) * 1.5} dur="2.5s" repeatCount="indefinite" />
                   <animate attributeName="opacity" from="0.4" to="0" dur="2.5s" repeatCount="indefinite" />
                 </circle>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export default MapContainer;
