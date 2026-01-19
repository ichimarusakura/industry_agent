
import { IndustryType, ProvinceData, Company } from './types';

export const INDUSTRIES: IndustryType[] = ['服装纺织', '钢铁', '装备制造'];

export const KNOWLEDGE_DOCS = [
  { id: 'k1', name: '2024年全球半导体产业链全景分析', type: 'PDF', size: '12.4 MB', date: '2024-03-20', cat: '行业研究报告' },
  { id: 'k2', name: '长三角纺织服装产业转移趋势研究', type: 'DOCX', size: '8.1 MB', date: '2024-03-15', cat: '产业链图谱' },
  { id: 'k3', name: '新型显示产业重点招商项目建议书', type: 'PDF', size: '5.2 MB', date: '2024-03-10', cat: '招商手册' },
  { id: 'k4', name: 'XX高新技术开发区地价与配套手册', type: 'PDF', size: '15.6 MB', date: '2024-02-28', cat: '园区分析' },
  { id: 'k5', name: '钢铁行业绿色转型技术路径白皮书', type: 'PDF', size: '22.1 MB', date: '2024-02-20', cat: '行业研究报告' },
  { id: 'k6', name: '智能装备制造业上下游配套名录', type: 'XLSX', size: '3.4 MB', date: '2024-02-15', cat: '产业链图谱' },
];

export const DEFAULT_COMPANIES: Company[] = [
  { id: '1', name: '盛虹控股集团有限公司', province: '江苏', city: '苏州', type: '服装纺织', revenue: '3000亿', desc: '盛虹集团成立于1992年，是一家石化印染实业集团。' },
  { id: '2', name: '恒力集团', province: '江苏', city: '苏州', type: '服装纺织', revenue: '6000亿', desc: '恒力集团始建于1994年，立足主业，坚持全产业链发展。' },
  { id: '3', name: '宝武钢铁集团', province: '上海', city: '上海', type: '钢铁', revenue: '9000亿', desc: '中国宝武钢铁集团有限公司是国有独资公司。' },
  { id: '4', name: '三一重工', province: '湖南', city: '长沙', type: '装备制造', revenue: '1000亿', desc: '三一重工主要从事工程机械制造。' },
  { id: '5', name: '中联重科', province: '湖南', city: '长沙', type: '装备制造', revenue: '800亿', desc: '装备制造领域的龙头企业之一。' },
];

export const PROVINCES = [
  { id: 'BJ', name: '北京' }, { id: 'SH', name: '上海' }, { id: 'GD', name: '广东' }, { id: 'JS', name: '江苏' },
  { id: 'ZJ', name: '浙江' }, { id: 'SD', name: '山东' }, { id: 'HN', name: '河南' }, { id: 'SC', name: '四川' },
  { id: 'HB', name: '湖北' }, { id: 'AH', name: '安徽' }, { id: 'FJ', name: '福建' }, { id: 'HLJ', name: '黑龙江' },
  { id: 'LN', name: '辽宁' }, { id: 'HB2', name: '河北' }, { id: 'SX', name: '山西' }, { id: 'NM', name: '内蒙古' },
  { id: 'JX', name: '江西' }, { id: 'HN2', name: '湖南' }, { id: 'GX', name: '广西' }, { id: 'HA', name: '海南' },
  { id: 'CQ', name: '重庆' }, { id: 'GZ', name: '贵州' }, { id: 'YN', name: '云南' }, { id: 'XZ', name: '西藏' },
  { id: 'SX2', name: '陕西' }, { id: 'GS', name: '甘肃' }, { id: 'QH', name: '青海' }, { id: 'NX', name: '宁夏' },
  { id: 'XJ', name: '新疆' }, { id: 'TW', name: '台湾' }, { id: 'HK', name: '香港' }, { id: 'MO', name: '澳门' }
];

export const getMockData = (province: string, industry: IndustryType): ProvinceData => {
  return {
    id: province,
    name: province,
    topCities: [
      { city: '苏州市', count: Math.floor(Math.random() * 500) + 500 },
      { city: '广州市', count: Math.floor(Math.random() * 450) + 400 },
      { city: '杭州市', count: Math.floor(Math.random() * 400) + 350 },
      { city: '宁波市', count: Math.floor(Math.random() * 350) + 300 },
      { city: '青岛市', count: Math.floor(Math.random() * 300) + 250 },
      { city: '无锡市', count: Math.floor(Math.random() * 250) + 200 },
      { city: '常州市', count: Math.floor(Math.random() * 200) + 150 },
      { city: '温州市', count: Math.floor(Math.random() * 150) + 100 },
      { city: '佛山市', count: Math.floor(Math.random() * 100) + 80 },
      { city: '南京市', count: Math.floor(Math.random() * 80) + 50 },
    ].sort((a, b) => b.count - a.count),
    distribution: [
      { name: '原材料供应', value: 35 },
      { name: '生产制造', value: 45 },
      { name: '设备加工', value: 25 },
      { name: '物流运输', value: 15 },
      { name: '售后服务', value: 10 },
    ],
    radar: [
      { subject: '上市公司', A: 80 + Math.random() * 20, fullMark: 100 },
      { subject: '专利数量', A: 70 + Math.random() * 30, fullMark: 100 },
      { subject: '强环节数', A: 90 + Math.random() * 10, fullMark: 100 },
      { subject: '弱环节数', A: 30 + Math.random() * 20, fullMark: 100 },
      { subject: '高新企业', A: 85 + Math.random() * 15, fullMark: 100 },
    ],
    companies: DEFAULT_COMPANIES.filter(c => c.type === industry || Math.random() > 0.5)
  };
};
