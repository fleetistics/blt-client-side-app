// showLeave
import * as React from 'react';
import { Pressable, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LogOut } from 'lucide-react-native';
import { Text } from '@/app.Commons/controls/text';
import { useBltSession } from '@/design-analisis/dataLayer/hooks/bltSessionContext';
import { BLT_STYLES } from '@/design-analisis/uiColorScheme/styles';
import type { NavigatorPages } from '@/navigator/pages-config';

export function LeaveTeamModal() {
  const navigation = useNavigation<NativeStackNavigationProp<NavigatorPages>>();
  const { actions } = useBltSession();

  const confirmLeave = () => {
    actions.resetSession();
    navigation.reset({ index: 0, routes: [{ name: 'BltSplashPage' }] });
  };

  return (
    <View className={BLT_STYLES.modalOverlay}>
      <View className={`${BLT_STYLES.modalCard} items-center`}>
        <View className="w-[52px] h-[52px] rounded-full bg-[#fee2e2] items-center justify-center mb-3">
          <LogOut size={21} color="#dc2626" />
        </View>
        <Text className="text-[17px] font-bold text-[#111827] mb-2">Leave Team?</Text>
        <Text className="text-[13.5px] text-[#374151] text-center leading-[1.5] mb-4.5">
          You will be removed from the team. Reenter the code to join again.
        </Text>
        <View className="flex-row gap-2.5 w-full">
          <Pressable onPress={() => navigation.goBack()} className="flex-1 bg-[#e5e7eb] rounded-[10px] py-3 items-center">
            <Text className="text-[#1f2937] text-sm font-semibold">Cancel</Text>
          </Pressable>
          <Pressable onPress={confirmLeave} className="flex-1 bg-[#dc2626] rounded-[10px] py-3 items-center">
            <Text className="text-white text-sm font-semibold">Leave</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
