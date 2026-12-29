export type JourneyEntry = {
  id: string;
  period?: string;
  periodKey?: string;
  detailKeys?: string[];
  kind: 'education' | 'work' | 'canada' | 'now';
};

export const journey: JourneyEntry[] = [
  { id: 'university', period: '2013.09 – 2017.06', kind: 'education' },
  { id: 'kyec', period: '2016.07 – 2019.07', kind: 'work', detailKeys: ['journey_kyec_detail_1', 'journey_kyec_detail_2', 'journey_kyec_detail_3', 'journey_kyec_detail_4', 'journey_kyec_detail_5'] },
  { id: 'dingye', period: '2020.07 – 2021.04', kind: 'work', detailKeys: ['journey_dingye_detail_1', 'journey_dingye_detail_2', 'journey_dingye_detail_3'] },
  { id: 'chizen', period: '2021.08 – 2022.01', kind: 'work', detailKeys: ['journey_chizen_detail_1', 'journey_chizen_detail_2', 'journey_chizen_detail_3'] },
  { id: 'fuhui', period: '2022.06 – 2024.05', kind: 'work', detailKeys: ['journey_fuhui_detail_1', 'journey_fuhui_detail_2'] },
  { id: 'canada', periodKey: 'journey_canada_study_period', kind: 'canada', detailKeys: ['journey_canada_detail_1', 'journey_canada_detail_2'] },
  { id: 'canada_work', period: '2025.09 – 2026.09', kind: 'canada', detailKeys: ['journey_canada_work_detail_1', 'journey_canada_work_detail_2', 'journey_canada_work_detail_3', 'journey_canada_work_detail_4'] },
  { id: 'now', period: '2026.11', kind: 'now' },
];
