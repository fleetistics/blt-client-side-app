// splash
import * as React from 'react';
import { Image, Linking, Pressable, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Text } from '@/app.Commons/controls/text';
import type { NavigatorPages } from '@/navigator/pages-config';

const SPLASH_IMAGE = require('@/design-analisis/assets/splash-blue-locate-tactical.png');

export function SplashPage() {
  const navigation = useNavigation<NativeStackNavigationProp<NavigatorPages>>();

  const goIntro = React.useCallback(() => {
    navigation.replace('BltIntroPage');
  }, [navigation]);

  React.useEffect(() => {
    const timer = setTimeout(goIntro, 3000);
    return () => clearTimeout(timer);
  }, [goIntro]);

  return (
    <Pressable onPress={goIntro} className="flex-1 bg-[#0a1520]">
      <Image source={SPLASH_IMAGE} className="absolute inset-0 w-full h-full" resizeMode="cover" />
      <View className="flex-1 items-center justify-end px-6 pb-16">
        <View className="w-[68px] h-[3px] bg-[#f97400] mb-5.5" />
        <Text className="text-center text-[34px] font-bold tracking-[1.5px] text-white uppercase leading-[1.15]">
          Blue Locate{'\n'}Tactical
        </Text>
        <Text className="text-center text-[13px] font-semibold tracking-[3px] text-[#f97400] uppercase mt-3.5">
          Location Awareness. Officer Safety.
        </Text>
        <Pressable onPress={() => Linking.openURL('https://pubsafe.net')} className="mt-7">
          <Text className="text-[12px] font-medium text-white/65">Powered by PubSafe, Inc.</Text>
        </Pressable>
      </View>
    </Pressable>
  );
}
