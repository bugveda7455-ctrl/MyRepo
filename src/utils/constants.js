export const DISCOMS = [
  { id: 'uppcl', name: 'UPPCL', nameHi: 'यूपीपीसीएल', region: 'Uttar Pradesh' },
  { id: 'dvvnl', name: 'DVVNL', nameHi: 'डीवीवीएनएल', region: 'Delhi' },
  { id: 'pvvnl', name: 'PVVNL', nameHi: 'पीवीवीएनएल', region: 'Western UP' },
  { id: 'mvvnl', name: 'MVVNL', nameHi: 'एमवीवीएनएल', region: 'Central UP' },
  { id: 'puvvnl', name: 'PUVVNL', nameHi: 'पीयूवीवीएनएल', region: 'Eastern UP' },
];

export const CONNECTION_TYPES = [
  { id: 'domestic', name: 'Domestic / Residential', nameHi: 'घरेलू', rateMultiplier: 1 },
  { id: 'commercial', name: 'Commercial / Business', nameHi: 'वाणिज्यिक', rateMultiplier: 1.8 },
  { id: 'industrial', name: 'Industrial', nameHi: 'औद्योगिक', rateMultiplier: 2.2 },
];

export const BILL_STATUS = {
  NORMAL: 'normal',
  HIGH: 'high',
  VERY_HIGH: 'very_high',
};

export const STORAGE_KEYS = {
  BILL_HISTORY: 'bill_analysis_history',
  USER_PREFERENCES: 'user_preferences',
  SAVED_BILLS: 'saved_bills',
};

export const TARIFF_RATES = {
  domestic: {
    slabs: [
      { min: 0, max: 100, rate: 3.5, fixedCharge: 50 },
      { min: 101, max: 300, rate: 5.2, fixedCharge: 50 },
      { min: 301, max: 500, rate: 6.8, fixedCharge: 80 },
      { min: 501, max: Infinity, rate: 7.5, fixedCharge: 120 },
    ],
  },
  commercial: {
    slabs: [
      { min: 0, max: Infinity, rate: 7.2, fixedCharge: 200 },
    ],
  },
  industrial: {
    slabs: [
      { min: 0, max: Infinity, rate: 8.5, fixedCharge: 500 },
    ],
  },
};