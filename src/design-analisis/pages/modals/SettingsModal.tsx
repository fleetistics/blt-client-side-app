// showSettings
import * as React from 'react';
import { Alert, Image, Linking, Pressable, ScrollView, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CircleUser, FileText, Globe, LogOut, MessageCircle, Plus, RotateCw, Users, X } from 'lucide-react-native';
import { Text } from '@/app.Commons/controls/text';
import { useBltSession } from '@/design-analisis/dataLayer/hooks/bltSessionContext';
import type { NavigatorPages } from '@/navigator/pages-config';

function SettingsRow({ icon: Icon, label, onPress }: { icon: typeof Users; label: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} className="flex-row items-center gap-3.5 px-4 py-4 border-b border-[#e5e7eb] active:bg-[#f9fafb]">
      <View className="w-6 items-center">
        <Icon size={19} color="#4b5563" />
      </View>
      <Text className="text-[14.5px] font-medium text-[#1f2937]">{label}</Text>
    </Pressable>
  );
}

export function SettingsModal() {
  const navigation = useNavigation<NativeStackNavigationProp<NavigatorPages>>();
  const { state, actions } = useBltSession();

  const close = () => navigation.goBack();

  const leaveTeamAndReset = () => {
    actions.resetSession();
    navigation.reset({ index: 0, routes: [{ name: 'BltChoosePage' }] });
  };

  const leaveParty = () =>
    Alert.alert('Leave this team?', 'You will need a new code to rejoin.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Leave', style: 'destructive', onPress: leaveTeamAndReset },
    ]);

  const logout = () =>
    Alert.alert('Logout?', 'You will be removed from the team.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', style: 'destructive', onPress: leaveTeamAndReset },
    ]);

  return (
    <View className="flex-1 bg-white">
      <View className="bg-[#2563eb] pt-16 px-4 pb-3.5 flex-row items-center justify-between">
        <Text className="text-[17px] font-semibold text-white">Settings</Text>
        <Pressable onPress={close}>
          <X size={18} color="#ffffff" />
        </Pressable>
      </View>

      <View className="px-4 py-3.5 border-b border-[#e5e7eb] bg-[#f9fafb] flex-row items-center gap-3">
        <Image source={{ uri: state.profilePhoto }} className="w-[46px] h-[46px] rounded-full" />
        <View>
          <Text className="text-[14.5px] font-semibold text-[#1f2937]">{state.userName}</Text>
          <Text className="text-[12.5px] text-[#4b5563]">Officer</Text>
        </View>
      </View>

      <ScrollView className="flex-1">
        <SettingsRow icon={CircleUser} label="Edit Profile" onPress={() => navigation.replace('BltEditProfileModal')} />
        <SettingsRow icon={Plus} label="Create Team" onPress={leaveTeamAndReset} />
        <SettingsRow icon={RotateCw} label="Switch Teams" onPress={leaveTeamAndReset} />
        <SettingsRow icon={Users} label="Leave Team" onPress={leaveParty} />
        <SettingsRow icon={Globe} label="Get Free Team Manager Account" onPress={() => Linking.openURL('https://pubsafe.net/organization')} />
        <SettingsRow icon={FileText} label="Licensing" onPress={() => navigation.replace('BltLicenseModal')} />
        <SettingsRow icon={MessageCircle} label="Send Feedback" onPress={() => Linking.openURL('https://pubsafe.net/misc/feedback/')} />

        <Pressable onPress={logout} className="flex-row items-center gap-3.5 px-4 py-4 border-t-2 border-[#d1d5db] active:bg-[#fef2f2]">
          <View className="w-6 items-center">
            <LogOut size={18} color="#dc2626" />
          </View>
          <Text className="text-[14.5px] font-medium text-[#dc2626]">Logout</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}
