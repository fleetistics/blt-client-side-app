// Color palette extracted from the "Blue Locate Tactical" design
// (new-gen-designs/blue_locate_tactical-CP-013). Kept separate from the app-wide
// uiColorScheme/constants.ts tokens because this design uses its own literal
// palette (blue/orange brand, colored status pills) rather than the neutral
// shadcn-style tokens used elsewhere in the app.

export const BLT_COLORS = {
  brandBlue: '#2563eb',
  brandBlueDark: '#1d4ed8',
  brandBlueDarker: '#1e40af',
  brandBlueLight: '#eff6ff',
  brandBlueBorder: '#bfdbfe',
  brandOrange: '#f97400',

  splashBg: '#0a1520',

  textDark: '#111827',
  textBody: '#1f2937',
  textMuted: '#374151',
  textSubtle: '#4b5563',
  textFaint: '#6b7280',
  textPlaceholder: '#9ca3af',

  border: '#d1d5db',
  borderLight: '#e5e7eb',
  surfaceMuted: '#f3f4f6',
  surfaceSubtle: '#f9fafb',
  white: '#ffffff',
  black: '#000000',

  destructive: '#dc2626',
  destructiveDark: '#b91c1c',
  destructiveBg: '#fee2e2',
  destructiveBorder: '#fca5a5',

  success: '#16a34a',
  successDark: '#15803d',

  purple: '#9333ea',
  purpleBg: '#faf5ff',
  purpleBorder: '#e9d5ff',
  purpleAccentBg: '#f3e8ff',
  purpleAccentBorder: '#d8b4fe',

  info: '#2563eb',
  infoBg: '#eff6ff',
  infoBorder: '#bfdbfe',

  warning: '#ca8a04',
  warningBg: '#fefce8',
  warningBorder: '#fef08a',

  gold: '#eab308',
  goldBg: '#fef9c3',
  goldText: '#a16207',

  gray: '#6b7280',
  grayDark: '#4b5563',
} as const;

export type MemberStatusId = 'active' | 'searching' | 'break' | 'emergency' | 'out';

export type StatusVisual = {
  label: string;
  color: string;
  chipBg: string;
  chipColor: string;
};

// Mirrors the STATUS map in the source design's App.jsx.
export const BLT_STATUS: Record<MemberStatusId, StatusVisual> = {
  active: { label: 'Active', color: '#22c55e', chipBg: '#dcfce7', chipColor: '#15803d' },
  searching: { label: 'Search', color: '#3b82f6', chipBg: '#dbeafe', chipColor: '#1d4ed8' },
  break: { label: 'On Break', color: '#eab308', chipBg: '#fef9c3', chipColor: '#a16207' },
  emergency: { label: 'Emergency', color: '#ef4444', chipBg: '#fee2e2', chipColor: '#b91c1c' },
  out: { label: 'Checked Out', color: '#6b7280', chipBg: '#f3f4f6', chipColor: '#374151' },
};

export const BLT_UPDATE_TYPE_COLORS: Record<string, { iconColor: string; bg: string; borderColor: string }> = {
  info: { iconColor: '#2563eb', bg: '#eff6ff', borderColor: '#bfdbfe' },
  success: { iconColor: '#16a34a', bg: '#f0fdf4', borderColor: '#bbf7d0' },
  warning: { iconColor: '#ca8a04', bg: '#fefce8', borderColor: '#fef08a' },
  emergency: { iconColor: '#dc2626', bg: '#fef2f2', borderColor: '#fecaca' },
  message: { iconColor: '#9333ea', bg: '#faf5ff', borderColor: '#e9d5ff' },
  user: { iconColor: '#2563eb', bg: '#eff6ff', borderColor: '#bfdbfe' },
};
