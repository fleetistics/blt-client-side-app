// choose
import * as React from 'react';
import { Image, Linking, Pressable, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Text } from '@/app.Commons/controls/text';
import { useBltSession } from '@/design-analisis/dataLayer/hooks/bltSessionContext';
import { BLT_STYLES } from '@/design-analisis/uiColorScheme/styles';
import type { NavigatorPages } from '@/navigator/pages-config';

const PUBSAFE_LOGO = require('@/design-analisis/assets/pubsafe-square-logo.jpg');

export function ChoosePage() {
  const navigation = useNavigation<NativeStackNavigationProp<NavigatorPages>>();
  const { actions } = useBltSession();

  const goMode = (mode: 'create' | 'join') => {
    actions.setPendingMode(mode);
    navigation.navigate('BltTermsPage');
  };

  return (
    <View className={BLT_STYLES.authCardWrap}>
      <View className={BLT_STYLES.authCard}>
        <Pressable onPress={() => Linking.openURL('https://pubsafe.net')} className="items-center mb-3.5">
          <Image source={PUBSAFE_LOGO} className="w-20 h-20 rounded-xl" resizeMode="cover" />
        </Pressable>
        <Text className="text-2xl font-bold text-[#1f2937] mb-5.5 text-center">Blue Locate Tactical</Text>
        <View className="gap-3">
          <Pressable onPress={() => goMode('create')} className={BLT_STYLES.primaryButton}>
            <Text className={BLT_STYLES.primaryButtonText}>Create New Team</Text>
          </Pressable>
          <Pressable onPress={() => goMode('join')} className={BLT_STYLES.secondaryButton}>
            <Text className={BLT_STYLES.secondaryButtonText}>Join Existing Team</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
