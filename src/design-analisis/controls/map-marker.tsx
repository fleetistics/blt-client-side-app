import * as React from 'react';
import { Pressable, View } from 'react-native';
import Svg, { Path, Text as SvgText } from 'react-native-svg';
import { Text } from '@/app.Commons/controls/text';
import { Star } from 'lucide-react-native';
import type { TeamMemberViewDto } from '@/design-analisis/dataLayer/model/teamMemberDto';
import { MapUnitIcon } from '@/components/map/map-unit-icon';
import { BLT_STATUS } from '@/design-analisis/uiColorScheme/colors';

export function MapMarker({
  member,
  xPct,
  yPct,
  showLabel,
  isCurrentUser,
  unitIcon,
  isPrimary,
  onPress,
}: {
  member: TeamMemberViewDto;
  xPct: number;
  yPct: number;
  showLabel: boolean;
  isCurrentUser: boolean;
  unitIcon: import('@/design-analisis/dataLayer/model/teamMemberDto').UnitIconId;
  isPrimary: boolean;
  onPress: () => void;
}) {
  const status = BLT_STATUS[member.status];
  const isEmergency = member.status === 'emergency';
  const size = isCurrentUser ? 24 : 18;
  const borderW = isCurrentUser ? 4 : 3;
  const showUnitIcon = isCurrentUser && unitIcon !== 'triangle';
  const backTriColor = isEmergency ? '#ef4444' : isPrimary ? '#000000' : null;
  const label = isCurrentUser ? 'You' : `Unit ${member.id.replace('user', '')}, ${member.name.split(' ').pop()}`;

  return (
    <Pressable
      onPress={onPress}
      style={{
        position: 'absolute',
        left: `${xPct}%`,
        top: `${yPct}%`,
        transform: [{ translateX: -size / 2 }, { translateY: -size / 2 }],
        alignItems: 'center',
      }}
    >
      <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
        {backTriColor && (
          <Svg width={size + 20} height={size + 20} viewBox="0 0 48 48" style={{ position: 'absolute', top: -14, left: -10 }}>
            <Path d="M24 4 L46 44 L2 44 Z" fill={backTriColor} />
          </Svg>
        )}

        {isEmergency ? (
          <Svg width={size + 12} height={size + 12} viewBox="0 0 24 24">
            <Path d="M12 2 L23 22 L1 22 Z" fill="#ef4444" stroke="#ffffff" strokeWidth={2} />
            <SvgText x="12" y="18" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="bold">
              !
            </SvgText>
          </Svg>
        ) : (
          <MapUnitIcon
            id={unitIcon}
            size={size * 0.55}
            color="#ffffff"
            lightBarWidth={size * 0.4}
            lightBarHeight={size * 0.12}
            lightBarOffsetTop={3}
            showIcon={showUnitIcon}
            dotSize={size}
            dotColor={status.color}
            dotBorderWidth={borderW}
            dotBorderColor="#ffffff"
          />
        )}

        {!isEmergency && member.isTeamLead && (
          <View
            style={{
              position: 'absolute',
              top: -3,
              right: -3,
              width: 14,
              height: 14,
              borderRadius: 7,
              backgroundColor: '#eab308',
              borderWidth: 2,
              borderColor: '#ffffff',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Star size={7} color="#ffffff" fill="#ffffff" />
          </View>
        )}
      </View>

      {showLabel && (
        <View
          style={{
            marginTop: 4,
            backgroundColor: status.color,
            borderRadius: 5,
            paddingHorizontal: 7,
            paddingVertical: 2,
          }}
        >
          <Text className="text-white font-semibold" style={{ fontSize: 10.5 }}>
            {label}
          </Text>
        </View>
      )}
    </Pressable>
  );
}
