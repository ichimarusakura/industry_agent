
export type IndustryType = '服装纺织' | '钢铁' | '装备制造';

export interface Company {
  id: string;
  name: string;
  province: string;
  city: string;
  type: string;
  revenue: string;
  desc: string;
}

export interface IndustryStats {
  city: string;
  count: number;
}

export interface DistributionLink {
  name: string;
  value: number;
}

export interface RadarMetric {
  subject: string;
  A: number;
  fullMark: number;
}

export interface ProvinceData {
  id: string;
  name: string;
  topCities: IndustryStats[];
  distribution: DistributionLink[];
  radar: RadarMetric[];
  companies: Company[];
}

export type PageType = 'cockpit' | 'ai' | 'knowledge' | 'policy';
