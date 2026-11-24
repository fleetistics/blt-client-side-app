// showLicense
import * as React from 'react';
import { Image, Linking, Pressable, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Text } from '@/app.Commons/controls/text';
import { BLT_STYLES } from '@/design-analisis/uiColorScheme/styles';
import type { NavigatorPages } from '@/navigator/pages-config';

const PUBSAFE_LOGO = require('@/design-analisis/assets/pubsafe-square-logo.jpg');

export function LicenseModal() {
  const navigation = useNavigation<NativeStackNavigationProp<NavigatorPages>>();

  return (
    <View className={BLT_STYLES.modalOverlay}>
      <View className={`${BLT_STYLES.modalCard} items-center`}>
        <Pressable onPress={() => Linking.openURL('https://pubsafe.net')}>
          <Image source={PUBSAFE_LOGO} className="w-14 h-14 rounded-[10px] mb-2.5" resizeMode="cover" />
        </Pressable>
        <Text className="text-base font-semibold text-[#111827] mb-2">Licensing</Text>
        <Text className="text-[13px] text-[#374151] text-center mb-0.5">Blue Locate Tactical — Law Enforcement Coordination</Text>
        <Text className="text-[12.5px] text-[#6b7280] mb-0.5">Version 1.0.0</Text>
        <Pressable onPress={() => Linking.openURL('https://pubsafe.net')}>
          <Text className="text-xs text-[#9ca3af] underline mb-4">© 2026 PubSafe, LLC. All rights reserved.</Text>
        </Pressable>
        <Pressable onPress={() => navigation.goBack()} className="w-full bg-[#2563eb] rounded-[10px] py-3 items-center">
          <Text className="text-white text-sm font-semibold">Close</Text>
        </Pressable>
      </View>
    </View>
  );
}
