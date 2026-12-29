export type JourneyEntry = {
  id: string;
  period?: string;
  periodKey?: string;
  detailKeys?: string[];
  kind: 'education' | 'work' | 'canada' | 'now';
};

export const journey: JourneyEntry[] = [
  { id: 'university', period: '2013.09 – 2017.06', kind: 'education' },
  { id: 'kyec', period: '2016.07 – 2019.07', kind: 'work' },
  { id: 'dingye', period: '2020.07 – 2021.04', kind: 'work' },
  { id: 'chizen', period: '2021.08 – 2022.01', kind: 'work' },
  { id: 'fuhui', period: '2022.06 – 2024.05', kind: 'work' },
  { id: 'canada', periodKey: 'journey_canada_study_period', kind: 'canada', detailKeys: ['journey_canada_detail_1', 'journey_canada_detail_2'] },
  { id: 'canada_work', periodKey: 'journey_canada_work_period', kind: 'canada', detailKeys: ['journey_canada_work_detail_1', 'journey_canada_work_detail_2'] },
  { id: 'now', period: '2026.11', kind: 'now' },
];
