import * as React from 'react';
import { View } from 'react-native';

// Deterministic pseudo-QR pattern generated from the join code, matching the
// source design's App.jsx `qrCells` derivation (no real QR encoding — this is a
// decorative "Scan to Join" visual, and BltQrScanPage does the real scanning).
export function QrCodePreview({ code, size = 124 }: { code: string; size?: number }) {
  const value = code || 'XXXXXXXX';
  const cells: boolean[] = [];
  for (let i = 0; i < 64; i++) {
    const ch = value.charCodeAt(i % value.length);
    cells.push(((ch * (i + 7) + i * i * 3) % 9) < 4);
  }

  const inner = size - 12;
  const cellSize = (inner - 12) / 8;

  return (
    <View
      style={{
        width: size,
        height: size,
        borderWidth: 4,
        borderColor: '#1f2937',
        borderRadius: 8,
        padding: 6,
        backgroundColor: '#ffffff',
      }}
    >
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', width: inner, height: inner }}>
        {cells.map((on, i) => (
          <View
            key={i}
            style={{ width: cellSize, height: cellSize, backgroundColor: on ? '#000000' : '#ffffff', margin: 1 }}
          />
        ))}
      </View>
      {[
        { top: 3, left: 3 },
        { top: 3, right: 3 },
        { bottom: 3, left: 3 },
      ].map((pos, i) => (
        <View
          key={i}
          style={[
            { position: 'absolute', width: 22, height: 22, borderWidth: 3, borderColor: '#000', backgroundColor: '#fff' },
            pos,
          ]}
        >
          <View style={{ position: 'absolute', top: 3, left: 3, right: 3, bottom: 3, backgroundColor: '#000' }} />
        </View>
      ))}
    </View>
  );
}
