/**
 * Domestic Delivery Rate Card Data
 * Origin: Telangana (TG) to Any Location Across India
 */

export const RATE_CARD_META = {
  title: 'Domestic Delivery Rate Card',
  originSubtitle: 'From Telangana (TG) to Any Location Across India',
  minimumWeightKg: 1000,
  minimumNote: 'Minimum 1000 kg per shipment',
  rateDisclaimer:
    'Rates are subject to change and are not fixed; please confirm actual rate before booking.',
  termsNote: 'Subject to Standard Terms',
};

export const RATE_CARD_ZONES = [
  {
    id: 'north',
    name: 'North Zone',
    shortName: 'North',
    states: [
      { state: 'Chandigarh', code: 'CH', metro: 10, nonMetro: 12 },
      { state: 'Delhi', code: 'DL', metro: 10, nonMetro: 12 },
      { state: 'Haryana', code: 'HR', metro: 10, nonMetro: 12 },
      { state: 'Punjab', code: 'PB', metro: 10, nonMetro: 12 },
      { state: 'Uttar Pradesh', code: 'UP', metro: 10, nonMetro: 12 },
      { state: 'Uttarakhand', code: 'UK', metro: 10, nonMetro: 12 },
      { state: 'Rajasthan', code: 'RJ', metro: 10, nonMetro: 12 },
    ],
  },
  {
    id: 'south',
    name: 'South Zone',
    shortName: 'South',
    states: [
      { state: 'Andhra Pradesh', code: 'AP', metro: 8, nonMetro: 10 },
      { state: 'Karnataka', code: 'KA', metro: 8, nonMetro: 10 },
      { state: 'Kerala', code: 'KL', metro: 8, nonMetro: 10 },
      { state: 'Puducherry', code: 'PY', metro: 8, nonMetro: 10 },
      { state: 'Tamil Nadu', code: 'TN', metro: 8, nonMetro: 10 },
      { state: 'Telangana', code: 'TG', metro: 8, nonMetro: 10 },
    ],
  },
  {
    id: 'east',
    name: 'East Zone',
    shortName: 'East',
    states: [
      { state: 'Arunachal Pradesh', code: 'AR', metro: 20, nonMetro: 22 },
      { state: 'Assam', code: 'AS', metro: 16, nonMetro: 18 },
      { state: 'Bihar', code: 'BR', metro: 10, nonMetro: 12 },
      { state: 'Jharkhand', code: 'JH', metro: 10, nonMetro: 12 },
      { state: 'Manipur', code: 'MN', metro: 20, nonMetro: 22 },
      { state: 'Mizoram', code: 'MZ', metro: 20, nonMetro: 22 },
      { state: 'Nagaland', code: 'NL', metro: 20, nonMetro: 22 },
      { state: 'Odisha', code: 'OD', metro: 9, nonMetro: 11 },
      { state: 'Sikkim', code: 'SK', metro: 16, nonMetro: 18 },
      { state: 'West Bengal', code: 'WB', metro: 10, nonMetro: 12 },
    ],
  },
  {
    id: 'west',
    name: 'West Zone',
    shortName: 'West',
    states: [
      { state: 'Maharashtra', code: 'MH', metro: 8, nonMetro: 10 },
      { state: 'Gujarat', code: 'GJ', metro: 9, nonMetro: 11 },
      { state: 'Goa', code: 'GA', metro: 9, nonMetro: 11 },
      { state: 'Chhattisgarh', code: 'CG', metro: 9, nonMetro: 11 },
      { state: 'Dadra & Nagar Haveli', code: 'DNHDD', metro: 9, nonMetro: 11 },
      { state: 'Andaman & Nicobar', code: 'AN', metro: 9, nonMetro: 11 },
      { state: 'Lakshadweep', code: 'LD', metro: 9, nonMetro: 11 },
      { state: 'Ladakh', code: 'LA', metro: 25, nonMetro: 27 },
    ],
  },
  {
    id: 'special',
    name: 'HP, JK, ML, TR States',
    shortName: 'HP / JK / ML / TR',
    states: [
      { state: 'Himachal Pradesh', code: 'HP', metro: 14, nonMetro: 16 },
      { state: 'Jammu & Kashmir', code: 'JK', metro: 18, nonMetro: 20 },
      { state: 'Meghalaya', code: 'ML', metro: 20, nonMetro: 22 },
      { state: 'Tripura', code: 'TR', metro: 20, nonMetro: 22 },
    ],
  },
];

export const ALL_RATE_DESTINATIONS = RATE_CARD_ZONES.flatMap((zone) =>
  zone.states.map((item) => ({
    ...item,
    zoneId: zone.id,
    zoneName: zone.name,
  }))
);
