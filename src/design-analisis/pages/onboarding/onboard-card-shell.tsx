import * as React from 'react';
import { Image, Pressable, ScrollView, View } from 'react-native';
import { X } from 'lucide-react-native';
import { Text } from '@/app.Commons/controls/text';

const PUBSAFE_LOGO = require('@/design-analisis/assets/pubsafe-square-logo.jpg');

/** Blue gradient backdrop + white rounded card used by every onboarding step after Intro. */
export function OnboardCardShell({
  onClose,
  showHeader = true,
  scroll = true,
  children,
}: {
  onClose: () => void;
  showHeader?: boolean;
  scroll?: boolean;
  children: React.ReactNode;
}) {
  return (
    <View className="flex-1 bg-[#1e40af] items-center justify-center px-4.5 py-9">
      <View className="w-full bg-white rounded-2xl p-5 relative" style={{ maxHeight: '100%' }}>
        <Pressable onPress={onClose} className="absolute top-3 right-3 z-10 p-1.5 rounded-full active:bg-[#f3f4f6]">
          <X size={18} color="#4b5563" />
        </Pressable>

        {showHeader && (
          <View className="items-center mb-3.5">
            <Image source={PUBSAFE_LOGO} className="w-16 h-16 rounded-[10px]" resizeMode="cover" />
            <Text className="text-[21px] font-bold text-[#1f2937] mt-2">Blue Locate Tactical</Text>
          </View>
        )}

        {scroll ? (
          <ScrollView contentContainerClassName="gap-3 pb-1" showsVerticalScrollIndicator={false}>
            {children}
          </ScrollView>
        ) : (
          <View className="gap-3">{children}</View>
        )}
      </View>
    </View>
  );
}
