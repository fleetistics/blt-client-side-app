// app
import * as React from 'react';
import { Alert, Pressable, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Home, Map, MessageSquare, Settings, Users } from 'lucide-react-native';
import { Text } from '@/app.Commons/controls/text';
import { useBltSession, type BltMainTab } from '@/design-analisis/dataLayer/hooks/bltSessionContext';
import { useUpdatesFeed } from '@/design-analisis/dataLayer/hooks/useUpdatesFeed';
import { BLT_STATUS } from '@/design-analisis/uiColorScheme/colors';
import { MapTab } from '@/design-analisis/pages/main/MapTab';
import { HomeTab } from '@/design-analisis/pages/main/HomeTab';
import { TeamTab } from '@/design-analisis/pages/main/TeamTab';
import { UpdatesTab } from '@/design-analisis/pages/main/UpdatesTab';
import type { NavigatorPages } from '@/navigator/pages-config';

const TABS: { key: BltMainTab; label: string; icon: typeof Map }[] = [
  { key: 'map', label: 'Map', icon: Map },
  { key: 'home', label: 'Home', icon: Home },
  { key: 'team', label: 'Team', icon: Users },
  { key: 'updates', label: 'Updates', icon: MessageSquare },
];

export function BltMainPage() {
  const navigation = useNavigation<NativeStackNavigationProp<NavigatorPages>>();
  const { state, actions } = useBltSession();
  const { unreadCount } = useUpdatesFeed();

  const headerTeamName = state.brief?.teamLeadName || state.team?.teamName || 'Blue Locate Tactical';
  const headerTeamPhone = state.brief?.teamLeadPhone || '';
  const statusVisual = BLT_STATUS[state.userStatus];

  const backToHome = () => {
    Alert.alert('Return to join/create screen?', 'You will leave the current team.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Leave',
        style: 'destructive',
        onPress: () => {
          actions.resetSession();
          navigation.reset({ index: 0, routes: [{ name: 'BltChoosePage' }] });
        },
      },
    ]);
  };

  return (
    <View className="flex-1 bg-[#f9fafb]">
      <View className="bg-[#2563eb] pt-16 px-4 pb-3">
        <View className="flex-row items-start justify-between mb-2.5">
          <View className="flex-1 min-w-0">
            <View className="flex-row items-baseline gap-2">
              <Pressable onPress={backToHome}>
                <Text className="text-white/90 text-[13px] font-semibold">Blue Locate Tactical</Text>
              </Pressable>
              <Text className="text-white/70 text-[13px]">•</Text>
              <Text className="text-white text-base font-bold flex-shrink" numberOfLines={1}>
                {state.team?.teamName}
              </Text>
            </View>
            {!!state.team?.incidentName && <Text className="text-white/90 text-[12.5px] mt-0.5">{state.team.incidentName}</Text>}
            <Text className="text-white/75 text-[11px] mt-0.5">Code: {state.team?.partyCode}</Text>
          </View>
          <Pressable onPress={() => navigation.navigate('BltSettingsModal')} className="p-1">
            <Settings size={20} color="#ffffff" />
          </Pressable>
        </View>

        <View className="flex-row items-center justify-between">
          <View>
            <Text className="text-white/90 text-[13px]">{headerTeamName}</Text>
            <Text className="text-white/75 text-[11px]">{headerTeamPhone}</Text>
          </View>
          <View className="flex-row items-center gap-1.5 rounded-full px-3 py-1" style={{ backgroundColor: statusVisual.color }}>
            <Text className="text-white text-xs font-semibold">{statusVisual.label}</Text>
          </View>
        </View>
      </View>

      <View className="flex-1">
        {state.activeTab === 'map' && <MapTab />}
        {state.activeTab === 'home' && <HomeTab />}
        {state.activeTab === 'team' && <TeamTab />}
        {state.activeTab === 'updates' && <UpdatesTab />}
      </View>

      <View className="flex-shrink-0 bg-white border-t border-[#e5e7eb] flex-row items-center justify-around pt-2.5 pb-7">
        {TABS.map(({ key, label, icon: Icon }) => {
          const active = state.activeTab === key;
          return (
            <Pressable key={key} onPress={() => actions.setActiveTab(key)} className="items-center gap-1 px-3 py-1">
              <View>
                <Icon size={19} color={active ? '#2563eb' : '#4b5563'} />
                {key === 'updates' && unreadCount > 0 && (
                  <View className="absolute -top-1 -right-2 bg-[#ef4444] rounded-full w-4 h-4 items-center justify-center">
                    <Text className="text-white text-[10px] font-semibold">{unreadCount}</Text>
                  </View>
                )}
              </View>
              <Text className="text-[10.5px]" style={{ color: active ? '#2563eb' : '#4b5563' }}>
                {label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
