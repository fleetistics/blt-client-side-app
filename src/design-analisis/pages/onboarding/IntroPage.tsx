// intro
import * as React from 'react';
import { Image, Linking, Pressable, ScrollView, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Text } from '@/app.Commons/controls/text';
import { BLT_STYLES } from '@/design-analisis/uiColorScheme/styles';
import type { NavigatorPages } from '@/navigator/pages-config';

const PUBSAFE_LOGO = require('@/design-analisis/assets/pubsafe-square-logo.jpg');

export function IntroPage() {
  const navigation = useNavigation<NativeStackNavigationProp<NavigatorPages>>();

  return (
    <View className="flex-1 bg-[#1e40af] items-center justify-center px-5 pt-9 pb-9">
      <View className="w-full bg-white rounded-2xl p-6" style={{ maxHeight: '100%' }}>
        <Pressable onPress={() => Linking.openURL('https://pubsafe.net')} className="items-center mb-4.5">
          <Image source={PUBSAFE_LOGO} className="w-[88px] h-[88px] rounded-xl" resizeMode="cover" />
        </Pressable>
        <Text className="text-[28px] font-bold text-[#1f2937] mb-4 text-center">Blue Locate Tactical</Text>
        <Text className="text-[15px] font-bold text-[#1f2937] mb-3 text-center">
          Know where your team is—every step of the pursuit.
        </Text>
        <ScrollView className="mb-4" style={{ maxHeight: 260 }}>
          <Text className="text-[13px] leading-[1.6] text-[#374151] mb-2.5">
            Blue Locate Tactical™ is built for officers in the real world — patrol, SWAT, undercover, pursuit, or
            surveillance. It delivers real‑time team awareness with live member locations, instant messaging, and
            rapid coordination as situations evolve.
          </Text>
          <Text className="text-[13px] leading-[1.6] text-[#374151] mb-2.5">
            Create a team for any operation and set its duration. When the timer expires, all data is permanently
            deleted from every device and our servers. Nothing is stored, archived, or shared. Officers can go
            invisible at any moment, removing themselves from the map instantly.
          </Text>
          <Text className="text-[13px] leading-[1.6] text-[#374151]">
            The platform operates as a secure, closed‑loop system monitored only by the active team. No outside
            access. No lingering data. Just clarity, safety, and synchronized situational awareness when stakes are
            high and confusion is costly.
          </Text>
        </ScrollView>
        <Pressable onPress={() => navigation.replace('BltChoosePage')} className={BLT_STYLES.primaryButton}>
          <Text className={BLT_STYLES.primaryButtonText}>Get Started</Text>
        </Pressable>
      </View>
    </View>
  );
}
