import * as React from 'react';
import { Pressable, View } from 'react-native';
import { Text } from '@/app.Commons/controls/text';
import { BLT_STATUS, type MemberStatusId } from '@/design-analisis/uiColorScheme/colors';

export function StatusPill({ status, size = 'md' }: { status: MemberStatusId; size?: 'sm' | 'md' }) {
  const visual = BLT_STATUS[status];
  const padding = size === 'sm' ? 'px-2.5 py-0.5' : 'px-3 py-1';
  const fontSize = size === 'sm' ? 'text-[11.5px]' : 'text-xs';
  return (
    <View className={`rounded-full ${padding}`} style={{ backgroundColor: visual.chipBg }}>
      <Text className={`${fontSize} font-semibold`} style={{ color: visual.chipColor }}>
        {visual.label}
      </Text>
    </View>
  );
}

/** Solid (non-chip) status pill, used for the map header pill and the tappable status button on a team member card. */
export function StatusPillSolid({ status, onPress }: { status: MemberStatusId; onPress?: () => void }) {
  const visual = BLT_STATUS[status];
  const content = <Text className="text-xs font-semibold text-white">{visual.label}</Text>;
  if (!onPress) {
    return (
      <View className="flex-row items-center gap-1.5 rounded-full px-3 py-1" style={{ backgroundColor: visual.color }}>
        {content}
      </View>
    );
  }
  return (
    <Pressable onPress={onPress} className="flex-row items-center gap-1.5 rounded-full px-3 py-1" style={{ backgroundColor: visual.color }}>
      {content}
    </Pressable>
  );
}
