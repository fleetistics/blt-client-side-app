// team (activeView === 'team', inside the "app" screen)
import * as React from 'react';
import { Image, Linking, Pressable, ScrollView, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Svg, { Path } from 'react-native-svg';
import { ChevronDown, ChevronUp, MapPin, Star, X } from 'lucide-react-native';
import { Text } from '@/app.Commons/controls/text';
import { BltCard } from '@/design-analisis/controls/card';
import { useBltSession } from '@/design-analisis/dataLayer/hooks/bltSessionContext';
import { useAllTeamMembers, useFilteredTeamRoster } from '@/design-analisis/dataLayer/hooks/useTeamMembers';
import { BLT_STATUS, type MemberStatusId } from '@/design-analisis/uiColorScheme/colors';
import type { NavigatorPages } from '@/navigator/pages-config';

const STATUS_CYCLE: MemberStatusId[] = ['active', 'searching', 'break', 'emergency'];

export function TeamTab() {
  const navigation = useNavigation<NativeStackNavigationProp<NavigatorPages>>();
  const { state, actions } = useBltSession();
  const roster = useFilteredTeamRoster();
  const totalMembers = useAllTeamMembers().filter((m) => !m.isCurrentUser).length;
  const tq = state.teamSearch.trim();

  return (
    <ScrollView className="flex-1" contentContainerClassName="p-4">
      <BltCard>
        <Text className="text-base font-semibold text-[#111827] mb-3">Team Members</Text>

        <View className="mb-3.5">
          <View className="relative">
            <TextInput
              value={state.teamSearch}
              onChangeText={actions.setTeamSearch}
              placeholder="Search by name or phone..."
              className="border border-[#d1d5db] rounded-[10px] px-3 py-2.5 pr-9 text-[13.5px] text-[#111827]"
            />
            {!!tq && (
              <Pressable onPress={() => actions.setTeamSearch('')} className="absolute right-2.5 top-0 bottom-0 justify-center">
                <X size={13} color="#9ca3af" />
              </Pressable>
            )}
          </View>
          {!!tq && (
            <Text className="text-[12.5px] text-[#4b5563] mt-2">
              Showing {roster.length} of {totalMembers} members
            </Text>
          )}
        </View>

        <View className="gap-2.5">
          {roster.map((m) => {
            const expanded = state.expandedId === m.id;
            const fav = !!state.favorites[m.id];
            const onToggle = () => {
              if (m.isTeamLead) {
                navigation.navigate('BltTeamLeadInfoModal');
                return;
              }
              actions.setExpandedId(m.id);
            };
            return (
              <View
                key={m.id}
                className="rounded-xl overflow-hidden"
                style={{
                  backgroundColor: m.status === 'emergency' ? '#fef2f2' : '#ffffff',
                  borderWidth: m.status === 'emergency' ? 2 : 1,
                  borderColor: m.status === 'emergency' ? '#ef4444' : '#e5e7eb',
                }}
              >
                <Pressable onPress={onToggle} className="flex-row items-center gap-3 p-3">
                  <View className="w-12 h-12 items-center justify-center">
                    {m.status === 'emergency' && (
                      <Svg width={56} height={56} viewBox="0 0 56 56" style={{ position: 'absolute', top: -4, left: -4 }}>
                        <Path d="M28 4 L54 52 L2 52 Z" fill="#ef4444" />
                      </Svg>
                    )}
                    <Image source={{ uri: m.photoUrl }} className="w-[46px] h-[46px] rounded-full border-2 border-white" />
                    <View
                      className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-white"
                      style={{ backgroundColor: BLT_STATUS[m.status].color }}
                    />
                    {m.isTeamLead && (
                      <View className="absolute -top-0.5 -left-0.5 w-4 h-4 rounded-full bg-[#eab308] border-2 border-white items-center justify-center">
                        <Star size={8} color="#ffffff" fill="#ffffff" />
                      </View>
                    )}
                  </View>

                  <View className="flex-1 min-w-0">
                    <View className="flex-row items-center gap-1.5">
                      <Text className="text-sm font-medium text-[#111827]">{m.name}</Text>
                      {fav && <Star size={12} color="#eab308" fill="#eab308" />}
                    </View>
                    <Text className="text-[12.5px] text-[#4b5563] mt-0.5">{m.role}</Text>
                    <Text className="text-[11px] text-[#6b7280] mt-0.5">{m.lastSeen}</Text>
                  </View>

                  {expanded ? <ChevronUp size={14} color="#9ca3af" /> : <ChevronDown size={14} color="#9ca3af" />}
                </Pressable>

                {expanded && (
                  <View
                    className="border-t border-[#e5e7eb] p-3 gap-2.5"
                    style={{ backgroundColor: m.status === 'emergency' ? '#fee2e2' : '#f9fafb' }}
                  >
                    <View className="flex-row items-center justify-between gap-2">
                      <Pressable onPress={() => Linking.openURL(`tel:${m.phone}`)}>
                        <Text className="text-[#2563eb] text-[13px]">{m.phone}</Text>
                      </Pressable>
                      <Pressable
                        onPress={() => actions.setMemberStatus(m.id, STATUS_CYCLE[(STATUS_CYCLE.indexOf(m.status) + 1) % STATUS_CYCLE.length])}
                        className="rounded-full px-3 py-1"
                        style={{ backgroundColor: BLT_STATUS[m.status].color }}
                      >
                        <Text className="text-white text-[11.5px] font-medium">{BLT_STATUS[m.status].label}</Text>
                      </Pressable>
                    </View>
                    <View className="flex-row gap-2">
                      <Pressable
                        onPress={() => actions.toggleFavorite(m.id)}
                        className="flex-1 flex-row items-center justify-center gap-1.5 rounded-lg py-2.5"
                        style={{ backgroundColor: fav ? '#eab308' : '#e5e7eb' }}
                      >
                        <Star size={12} color={fav ? '#ffffff' : '#374151'} fill={fav ? '#ffffff' : 'none'} />
                        <Text className="text-[13px] font-medium" style={{ color: fav ? '#ffffff' : '#374151' }}>
                          {fav ? 'Unfavorite' : 'Favorite'}
                        </Text>
                      </Pressable>
                      <Pressable
                        onPress={() => {
                          actions.setSelectedId(m.id);
                          actions.setActiveTab('map');
                        }}
                        className="flex-1 flex-row items-center justify-center gap-1.5 bg-[#2563eb] rounded-lg py-2.5"
                      >
                        <MapPin size={12} color="#ffffff" />
                        <Text className="text-white text-[13px] font-medium">Find on Map</Text>
                      </Pressable>
                    </View>
                  </View>
                )}
              </View>
            );
          })}

          {roster.length === 0 && (
            <Text className="text-center text-[13px] text-[#6b7280] py-3.5">
              {tq ? `No members found matching "${state.teamSearch}"` : 'No team members found'}
            </Text>
          )}
        </View>
      </BltCard>
    </ScrollView>
  );
}
