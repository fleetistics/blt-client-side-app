import * as React from 'react';
import { Pressable } from 'react-native';

export function MapIconButton({
  onPress,
  backgroundColor = '#ffffff',
  borderColor,
  borderWidth = 0,
  children,
}: {
  onPress: () => void;
  backgroundColor?: string;
  borderColor?: string;
  borderWidth?: number;
  children: React.ReactNode;
}) {
  return (
    <Pressable
      onPress={onPress}
      className="w-10 h-10 rounded-[10px] shadow-lg shadow-black/20 items-center justify-center"
      style={{ backgroundColor, borderColor, borderWidth }}
    >
      {children}
    </Pressable>
  );
}
