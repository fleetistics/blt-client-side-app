import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

type TriangleIconProps = {
  size?: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
};

export function TriangleIcon({ size = 18, fill = 'none', stroke, strokeWidth = 2 }: TriangleIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M12 2 L23 22 L1 22 Z" fill={fill} stroke={stroke} strokeWidth={strokeWidth} />
    </Svg>
  );
}
