import * as React from 'react';
import { View } from 'react-native';
import { CruiserLightBar, UnitIconGlyph } from '@/design-analisis/controls/unit-icon-glyph';
import type { UnitIconId } from '@/design-analisis/dataLayer/model/teamMemberDto';

export function MapUnitIcon({
  id,
  size = 17,
  color = '#4b5563',
  lightBarWidth = 10,
  lightBarHeight = 3,
  lightBarOffsetTop = 0,
  showIcon = true,
  dotSize,
  dotColor,
  dotBorderWidth = 0,
  dotBorderColor = '#ffffff',
}: {
  id: UnitIconId;
  size?: number;
  color?: string;
  lightBarWidth?: number;
  lightBarHeight?: number;
  lightBarOffsetTop?: number;
  /** Whether to render the glyph (and cruiser light bar) at all — the dot still renders without it. */
  showIcon?: boolean;
  /** Diameter of the status dot. Defaults to `size` when a dot is requested. */
  dotSize?: number;
  /** Background color of the status dot. Omit to render just the glyph, with no dot. */
  dotColor?: string;
  dotBorderWidth?: number;
  dotBorderColor?: string;
}) {
  const icon = showIcon && (
    <>
      {id === 'cruiser' && (
        <View style={{ position: 'absolute', top: lightBarOffsetTop }}>
          <CruiserLightBar width={lightBarWidth} height={lightBarHeight} />
        </View>
      )}
      <UnitIconGlyph id={id} size={size} color={color} />
    </>
  );

  if (!dotColor) return <>{icon}</>;

  const diameter = dotSize ?? size;
  return (
    <View
      style={{
        width: diameter,
        height: diameter,
        borderRadius: diameter / 2,
        backgroundColor: dotColor,
        borderWidth: dotBorderWidth,
        borderColor: dotBorderColor,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {icon}
    </View>
  );
}
