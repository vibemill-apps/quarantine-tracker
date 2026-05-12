// Real data based on source material for hantavirus cruise incident

export interface StatCardData {
  id: string;
  label: string;
  value: string;
  sublabel: string;
  trend?: 'up' | 'down' | 'neutral';
  color: string; // tailwind color class
}

export interface PassengerRecord {
  id: number;
  status: string;
  location: string;
  daysInFacility: number;
  notes: string;
}

export interface TimelineEvent {
  date: string;
  title: string;
  description: string;
}

export const statCards: StatCardData[] = [
  {
    id: 'evacuated',
    label: 'Passengers Evacuated',
    value: '17',
    sublabel: 'Americans from MV Hondius',
    trend: 'neutral',
    color: 'blue',
  },
  {
    id: 'quarantine',
    label: 'At National Quarantine Unit',
    value: '15',
    sublabel: 'Under 42-day observation',
    trend: 'neutral',
    color: 'emerald',
  },
  {
    id: 'biocontainment',
    label: 'In Biocontainment Unit',
    value: '1',
    sublabel: 'Tested positive, asymptomatic',
    trend: 'up',
    color: 'amber',
  },
  {
    id: 'transferred',
    label: 'Transferred to Atlanta',
    value: '2',
    sublabel: 'One with symptoms',
    trend: 'up',
    color: 'rose',
  },
];

export const passengerRecords: PassengerRecord[] = [
  { id: 1, status: 'quarantine', location: 'National Quarantine Unit', daysInFacility: 3, notes: 'Asymptomatic, under monitoring' },
  { id: 2, status: 'quarantine', location: 'National Quarantine Unit', daysInFacility: 3, notes: 'Asymptomatic' },
  { id: 3, status: 'quarantine', location: 'National Quarantine Unit', daysInFacility: 3, notes: 'Under observation' },
  { id: 4, status: 'quarantine', location: 'National Quarantine Unit', daysInFacility: 3, notes: '' },
  { id: 5, status: 'quarantine', location: 'National Quarantine Unit', daysInFacility: 3, notes: '' },
  { id: 6, status: 'quarantine', location: 'National Quarantine Unit', daysInFacility: 3, notes: '' },
  { id: 7, status: 'quarantine', location: 'National Quarantine Unit', daysInFacility: 3, notes: '' },
  { id: 8, status: 'quarantine', location: 'National Quarantine Unit', daysInFacility: 3, notes: '' },
  { id: 9, status: 'quarantine', location: 'National Quarantine Unit', daysInFacility: 3, notes: '' },
  { id: 10, status: 'quarantine', location: 'National Quarantine Unit', daysInFacility: 3, notes: '' },
  { id: 11, status: 'quarantine', location: 'National Quarantine Unit', daysInFacility: 3, notes: '' },
  { id: 12, status: 'quarantine', location: 'National Quarantine Unit', daysInFacility: 3, notes: '' },
  { id: 13, status: 'quarantine', location: 'National Quarantine Unit', daysInFacility: 3, notes: '' },
  { id: 14, status: 'quarantine', location: 'National Quarantine Unit', daysInFacility: 3, notes: '' },
  { id: 15, status: 'quarantine', location: 'National Quarantine Unit', daysInFacility: 3, notes: '' },
  { id: 16, status: 'biocontainment', location: 'Nebraska Biocontainment Unit', daysInFacility: 3, notes: 'Positive, asymptomatic' },
  { id: 17, status: 'transferred', location: 'Atlanta CDC', daysInFacility: 1, notes: 'Transferred with symptoms' },
  { id: 18, status: 'transferred', location: 'Atlanta CDC', daysInFacility: 1, notes: 'Transferred with symptoms' },
];

export const timelineEvents: TimelineEvent[] = [
  { date: '2026-05-08', title: 'Outbreak detected on MV Hondius', description: 'Multiple passengers report hantavirus symptoms. Ship diverts to Tenerife.' },
  { date: '2026-05-09', title: 'US government arranges repatriation', description: '17 American passengers to be flown to Nebraska via medical flight.' },
  { date: '2026-05-10', title: 'Passengers land in Omaha', description: 'Flight lands at Eppley Airfield. Passengers taken to UNMC National Quarantine Unit.' },
  { date: '2026-05-11', title: 'One tests positive, asymptomatic', description: 'Passenger transferred to Nebraska Biocontainment Unit for observation.' },
  { date: '2026-05-11', title: 'Two passengers sent to Atlanta', description: 'One symptomatic, one positive; transferred to CDC facility.' },
];

export const newsSource = {
  headline: 'Why cruise ship passengers with possible hantavirus exposure went to Nebraska',
  summary: 'The University of Nebraska is home to the only federally funded quarantine unit in the U.S. and a separate biocontainment unit that can treat people exposed to infectious diseases.',
  url: 'https://www.npr.org/2026/05/11/nx-s1-5818277/hantavirus-quarantine-cruise-ship',
};
// works
// recheck this
