import type { MemberStatusId } from '@/design-analisis/uiColorScheme/colors';

export type UnitIconId =
  | 'triangle'
  | 'atv'
  | 'bearcat'
  | 'bike'
  | 'boat'
  | 'cruiser'
  | 'foot'
  | 'helicopter'
  | 'k9'
  | 'motorcycle'
  | 'segway'
  | 'swat';

export type UnitIconOption = {
  id: UnitIconId;
  label: string;
};

// Mirrors UNIT_ICONS in the source design's App.jsx (icon rendering lives in
// design-analisis/controls/unit-icon.tsx).
export const UNIT_ICON_OPTIONS: UnitIconOption[] = [
  { id: 'triangle', label: 'Default' },
  { id: 'atv', label: 'ATV' },
  { id: 'bearcat', label: 'Bearcat' },
  { id: 'bike', label: 'Bike' },
  { id: 'boat', label: 'Boat' },
  { id: 'cruiser', label: 'Cruiser' },
  { id: 'foot', label: 'Foot' },
  { id: 'helicopter', label: 'Helicopter' },
  { id: 'k9', label: 'K-9' },
  { id: 'motorcycle', label: 'Motorcycle' },
  { id: 'segway', label: 'Segway' },
  { id: 'swat', label: 'SWAT' },
];

export type TeamMemberDto = {
  id: string;
  name: string;
  role: string;
  phone: string;
  lat: number;
  lng: number;
  lastSeen: string;
  lastUpdate: string;
  photoUrl: string;
  isTeamLead: boolean;
};

// Seed roster standing in for a backend team roster — app.Commons/dataLayer has no
// team/roster endpoint yet (see design-analisis/dataLayer/hooks/useBltSession for
// the rest of the mocked session). Mirrors MEMBERS in the source design's App.jsx.
export const BLT_SEED_MEMBERS: TeamMemberDto[] = [
  {
    id: 'user1',
    name: 'Sarah Chen',
    role: 'Team Lead',
    phone: '+1 555-123-4567',
    lat: 27.9512,
    lng: -82.458,
    lastSeen: 'Active now',
    lastUpdate: '6/11/2026, 2:35 PM',
    photoUrl: 'https://images.unsplash.com/photo-1746640546257-282229e53fd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200',
    isTeamLead: true,
  },
  {
    id: 'user2',
    name: 'Mike Rodriguez',
    role: 'Navigator',
    phone: '+1 555-234-5678',
    lat: 27.95,
    lng: -82.4565,
    lastSeen: '3 min ago',
    lastUpdate: '6/11/2026, 2:33 PM',
    photoUrl: 'https://images.unsplash.com/photo-1746640546257-282229e53fd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200',
    isTeamLead: false,
  },
  {
    id: 'user3',
    name: 'Emma Johnson',
    role: 'Medic',
    phone: '+1 555-345-6789',
    lat: 27.9518,
    lng: -82.4555,
    lastSeen: 'Active now',
    lastUpdate: '6/11/2026, 2:36 PM',
    photoUrl: 'https://images.unsplash.com/photo-1746640546257-282229e53fd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200',
    isTeamLead: false,
  },
  {
    id: 'user4',
    name: 'David Park',
    role: 'Officer',
    phone: '+1 555-456-7890',
    lat: 27.9495,
    lng: -82.459,
    lastSeen: '8 min ago',
    lastUpdate: '6/11/2026, 2:28 PM',
    photoUrl: 'https://images.unsplash.com/photo-1746640546257-282229e53fd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200',
    isTeamLead: false,
  },
];

export type TeamMemberViewDto = TeamMemberDto & {
  status: MemberStatusId;
  isCurrentUser: boolean;
};

export const MAP_BOUNDS = { minLat: 27.945, maxLat: 27.956, minLng: -82.463, maxLng: -82.451 };

export const DEFAULT_PROFILE_PHOTO =
  'https://images.unsplash.com/photo-1746640546257-282229e53fd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400';
