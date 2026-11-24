import * as React from 'react';
import { View, type ViewProps } from 'react-native';
import { cn } from '@/uiColorScheme/utils';

/** White rounded panel used throughout the BLT home/team/updates tabs. */
export function BltCard({ className, ...props }: ViewProps & { className?: string }) {
  return <View className={cn('bg-white rounded-xl p-4 shadow-sm shadow-black/10', className)} {...props} />;
}
