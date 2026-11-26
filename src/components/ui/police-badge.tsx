import Svg, { Path } from 'react-native-svg';
import { POLICE_BADGE_PATHS } from './police-badge-paths';

/** The badge artwork (assets/images/police-badge.svg) as shapes in a 1024x1024 space, for embedding in an <Svg>. */
export function PoliceBadgeShapes() {
  return (
    <>
      {POLICE_BADGE_PATHS.map((p, i) => (
        <Path key={i} d={p.d} fill={p.fill} transform={p.transform} />
      ))}
    </>
  );
}

export function PoliceBadge(props: { size?: number }) {
  const size = props.size ?? 96;
  return (
    <Svg width={size} height={size} viewBox="0 0 1024 1024">
      <PoliceBadgeShapes />
    </Svg>
  );
}
