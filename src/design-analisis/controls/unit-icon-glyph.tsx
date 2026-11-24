import * as React from 'react';
import { View } from 'react-native';
import {
  Bike,
  CarFront,
  Dog,
  Footprints,
  Helicopter,
  ShieldAlert,
  Ship,
  Siren,
  Truck,
  Zap,
  type LucideIcon,
} from 'lucide-react-native';
import type { UnitIconId } from '@/design-analisis/dataLayer/model/teamMemberDto';

// `triangle` (Default) intentionally has no glyph — the source design leaves the
// map dot plain in that case and only overlays an icon for the other unit types.
const UNIT_ICON_GLYPHS: Partial<Record<UnitIconId, LucideIcon>> = {
  atv: Truck,
  bearcat: Siren,
  bike: Bike,
  boat: Ship,
  cruiser: CarFront,
  foot: Footprints,
  helicopter: Helicopter,
  k9: Dog,
  motorcycle: Bike,
  segway: Zap,
  swat: ShieldAlert,
};

export function UnitIconGlyph({ id, size = 17, color = '#4b5563' }: { id: UnitIconId; size?: number; color?: string }) {
  const Icon = UNIT_ICON_GLYPHS[id];
  if (!Icon) return null;
  return <Icon size={size} color={color} />;
}

/** The two-tone red/blue light bar the source design overlays on the cruiser icon. */
export function CruiserLightBar({ width = 10, height = 3 }: { width?: number; height?: number }) {
  return (
    <View style={{ flexDirection: 'row', width, height, borderRadius: 1, overflow: 'hidden' }}>
      <View style={{ flex: 1, backgroundColor: '#dc2626' }} />
      <View style={{ flex: 1, backgroundColor: '#2563eb' }} />
    </View>
  );
}
