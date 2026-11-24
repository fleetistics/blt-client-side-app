// home (activeView === 'home', inside the "app" screen)
import * as React from 'react';
import { Alert, Image, Pressable, ScrollView, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Pencil, Share2, TriangleAlert } from 'lucide-react-native';
import { Text } from '@/app.Commons/controls/text';
import { BltCard } from '@/design-analisis/controls/card';
import { UpdateFeedRow } from '@/design-analisis/controls/update-feed-row';
import { useBltSession } from '@/design-analisis/dataLayer/hooks/bltSessionContext';
import { useUpdatesFeed } from '@/design-analisis/dataLayer/hooks/useUpdatesFeed';
import { briefToDisplayLines } from '@/design-analisis/dataLayer/model/teamBriefDto';
import type { NavigatorPages } from '@/navigator/pages-config';

export function HomeTab() {
  const navigation = useNavigation<NativeStackNavigationProp<NavigatorPages>>();
  const { state, actions } = useBltSession();
  const { preview } = useUpdatesFeed();

  const b = state.brief;
  const lines = b ? briefToDisplayLines(b) : null;
  const hasBriefContent = !!lines && (lines.briefLines.length > 0 || lines.raidLines.length > 0 || !!b?.photo);

  const confirmLeave = () => navigation.navigate('BltLeaveTeamModal');

  const toggleEmergency = () => {
    if (state.userStatus === 'emergency') {
      Alert.alert('Cancel emergency alert?', undefined, [
        { text: 'No', style: 'cancel' },
        { text: 'Yes', style: 'destructive', onPress: actions.toggleEmergency },
      ]);
    } else {
      Alert.alert('Send emergency alert?', 'This notifies all team members and command center.', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Send', style: 'destructive', onPress: actions.toggleEmergency },
      ]);
    }
  };

  const openUpdate = (id: string) => {
    actions.markUpdateRead(id);
    actions.setViewingUpdateId(id);
    navigation.navigate('BltUpdateViewModal');
  };

  return (
    <ScrollView className="flex-1" contentContainerClassName="p-4 gap-4">
      <BltCard>
        <Text className="text-base font-semibold text-[#111827] mb-3">Quick Actions</Text>
        <View className="flex-row flex-wrap gap-2.5">
          <Pressable onPress={confirmLeave} className="flex-1 min-w-[45%] bg-[#6b7280] rounded-[10px] py-3 items-center">
            <Text className="text-white text-sm font-semibold">Leave Team</Text>
          </Pressable>
          <Pressable
            onPress={() => navigation.navigate('BltShareUpdateModal')}
            className="flex-1 min-w-[45%] flex-row items-center justify-center gap-1.5 bg-[#3b82f6] rounded-[10px] py-3"
          >
            <Share2 size={13} color="#ffffff" />
            <Text className="text-white text-sm font-semibold">Share Update</Text>
          </Pressable>
          <Pressable onPress={toggleEmergency} className="w-full flex-row items-center justify-center gap-2 bg-[#dc2626] rounded-[10px] py-3.5">
            <TriangleAlert size={16} color="#ffffff" />
            <Text className="text-white text-sm font-bold">
              {state.userStatus === 'emergency' ? 'Cancel Emergency Alert' : 'EMERGENCY ALERT'}
            </Text>
          </Pressable>
        </View>
      </BltCard>

      <BltCard>
        <View className="flex-row items-center justify-between mb-3">
          <Text className="text-base font-semibold text-[#111827]">Team Brief</Text>
          <Pressable onPress={() => navigation.navigate('BltBriefEditModal')} className="flex-row items-center gap-1.5">
            <Pencil size={12} color="#2563eb" />
            <Text className="text-[13px] font-medium text-[#2563eb]">Edit</Text>
          </Pressable>
        </View>

        {hasBriefContent && lines && b ? (
          <View className="gap-1.5">
            {b.photo && <Image source={{ uri: b.photo }} className="w-[92px] h-[92px] rounded-[10px] border border-[#d1d5db]" />}
            {lines.briefLines.map((l, i) => (
              <Text key={i} className="text-[13px] text-[#374151]">
                <Text className="font-bold text-[#111827]">{l.label}: </Text>
                {l.text}
              </Text>
            ))}
            {lines.raidLines.length > 0 && (
              <View className="border-t border-[#e5e7eb] pt-1.5 mt-0.5">
                <Text className="font-semibold text-[#1f2937] mb-1">Raid Details</Text>
                {lines.raidLines.map((l, i) => (
                  <Text key={i} className="text-[13px] text-[#374151]">
                    <Text className="font-bold text-[#111827]">{l.label}: </Text>
                    {l.text}
                  </Text>
                ))}
              </View>
            )}
            {lines.teamLeadLines.length > 0 && (
              <View className="border-t border-[#e5e7eb] pt-1.5 mt-0.5">
                <Text className="font-semibold text-[#1f2937] mb-1">Team Lead</Text>
                {lines.teamLeadLines.map((l, i) => (
                  <Text key={i} className="text-[13px] text-[#374151]">
                    <Text className="font-bold text-[#111827]">{l.label}: </Text>
                    {l.text}
                  </Text>
                ))}
              </View>
            )}
          </View>
        ) : (
          <Text className="text-[13px] italic text-[#6b7280]">No team brief available</Text>
        )}
      </BltCard>

      <BltCard>
        <Text className="text-base font-semibold text-[#111827] mb-3">Recent Updates</Text>
        <View className="gap-2.5">
          {preview.map((u) => (
            <UpdateFeedRow key={u.id} item={u} truncate onPress={() => openUpdate(u.id)} />
          ))}
        </View>
        <Pressable onPress={() => actions.setActiveTab('updates')} className="mt-3">
          <Text className="text-center text-[13px] font-medium text-[#2563eb]">View All Updates →</Text>
        </Pressable>
      </BltCard>
    </ScrollView>
  );
}
