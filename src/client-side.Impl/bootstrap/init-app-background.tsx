import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, G, Line, Path } from 'react-native-svg';
import { BlueGradientBackground } from '@/components/ui/blue-gradient-background';
import { PoliceBadgeShapes } from '@/components/ui/police-badge';

/**
 * Same artwork and layout as the native Android splash (android/.../launch_screen.xml +
 * SplashHeroView.kt): gradient background, radar + police badge drawn as vectors in one fixed
 * design space (so they scale together on any screen), then title, tagline and footer text.
 * `slot` is shown in a reserved band between the badge and the title (e.g. a loading indicator);
 * the band exists on every screen (and in the native splash) so the artwork never shifts.
 * Children are rendered on top, centered.
 */

// Height of the band between badge and title; must match the Space in launch_screen.xml (dp).
const SLOT_HEIGHT = 88;

// Design space of the hero, in radar units (must match SplashHeroView.kt).
const DESIGN_W = 884.5;
const DESIGN_H = 1136;
const BADGE_SIZE = 555.5; // badge svg is 1024x1024
const BADGE_X = 159.6; // keeps the badge centered on the radar
const BADGE_Y = 579.5;

const ORANGE = '#F97400';

const RADAR_BLIPS: [number, number][] = [
  [619, 576],
  [359, 678],
  [680, 728],
  [280, 828],
  [480, 888],
  [760, 918],
];

function Radar() {
  // radar-only-blue.svg: viewBox "97.75 317.75 884.5 884.5"
  return (
    <G transform="translate(-97.75 -317.75)">
      <G stroke={ORANGE} strokeWidth={4.5} opacity={0.95} fill="none">
        {[440, 335, 230, 125].map((r) => (
          <Circle key={r} cx={540} cy={760} r={r} />
        ))}
        <Line x1={100} y1={760} x2={980} y2={760} />
        <Line x1={540} y1={320} x2={540} y2={1200} />
      </G>
      {RADAR_BLIPS.map(([x, y]) => (
        <G key={`${x}-${y}`}>
          <Circle cx={x} cy={y} r={36} fill="#1e3a5f" />
          <Circle cx={x} cy={y} r={18} fill="#fff" />
          <Circle cx={x} cy={y} r={10} fill="#5b9bd5" />
        </G>
      ))}
      <Path
        d="M540 725 C516 725 497 744 497 768 C497 800 540 838 540 838 C540 838 583 800 583 768 C583 744 564 725 540 725 Z"
        fill={ORANGE}
      />
      <Circle cx={540} cy={768} r={17} fill="#2156d9" />
    </G>
  );
}

function PoliceBadge() {
  return (
    <G transform={`translate(${BADGE_X} ${BADGE_Y}) scale(${BADGE_SIZE / 1024})`}>
      <PoliceBadgeShapes />
    </G>
  );
}

export function InitAppBackground(props: { children?: ReactNode; slot?: ReactNode }) {
  return (
    <BlueGradientBackground>
      <View style={styles.column} pointerEvents="box-none">
        <Svg
          style={styles.hero}
          viewBox={`0 0 ${DESIGN_W} ${DESIGN_H}`}
          preserveAspectRatio="xMidYMid meet"
        >
          <Radar />
          <PoliceBadge />
        </Svg>
        <View style={styles.slot} pointerEvents="box-none">
          {props.slot}
        </View>
        <Text style={styles.title}>
          {'BLUE LOCATE\nTACTICAL'}
          <Text style={styles.trademark}>™</Text>
        </Text>
        <Text style={styles.tagline}>LOCATION AWARENESS. OFFICER SAFETY.</Text>
      </View>
      <Text style={styles.poweredBy} pointerEvents="none">
        Powered by PubSafe, Inc.
      </Text>

      <View style={styles.content}>{props.children}</View>
    </BlueGradientBackground>
  );
}

const styles = StyleSheet.create({
  // Same paddings as the native splash layout
  column: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 56,
    paddingBottom: 72,
  },
  hero: { flex: 1, width: '100%' },
  slot: { height: SLOT_HEIGHT, width: '100%', alignItems: 'center', justifyContent: 'center', gap: 6 },
  title: {
    marginTop: 16,
    color: '#fff',
    fontSize: 34,
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 1.4,
    lineHeight: 42,
  },
  trademark: { fontSize: 12, fontWeight: 'bold' },
  tagline: {
    marginTop: 16,
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 3.6,
  },
  poweredBy: {
    position: 'absolute',
    bottom: 40,
    alignSelf: 'center',
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
