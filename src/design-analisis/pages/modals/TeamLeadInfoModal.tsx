// showCreatorModal
import * as React from 'react';
import { Image, Linking, Pressable, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MapPin, Phone, Star } from 'lucide-react-native';
import { Text } from '@/app.Commons/controls/text';
import { useBltSession } from '@/design-analisis/dataLayer/hooks/bltSessionContext';
import { useAllTeamMembers } from '@/design-analisis/dataLayer/hooks/useTeamMembers';
import { BLT_STYLES } from '@/design-analisis/uiColorScheme/styles';
import type { NavigatorPages } from '@/navigator/pages-config';

export function TeamLeadInfoModal() {
  const navigation = useNavigation<NativeStackNavigationProp<NavigatorPages>>();
  const { actions } = useBltSession();
  const members = useAllTeamMembers();
  const teamLead = members.find((m) => m.isTeamLead);

  if (!teamLead) return null;

  const viewOnMap = () => {
    actions.setSelectedId(teamLead.id);
    actions.setActiveTab('map');
    navigation.goBack();
  };

  return (
    <View className={BLT_STYLES.modalOverlay}>
      <View className={`${BLT_STYLES.modalCard} items-center`}>
        <Image source={{ uri: teamLead.photoUrl }} className="w-[72px] h-[72px] rounded-full border-[3px] border-[#eab308] mb-2.5" />
        <Text className="text-base font-semibold text-[#111827] mb-1">{teamLead.name}</Text>
        <View className="flex-row items-center gap-1.5 bg-[#fef9c3] px-2.5 py-1 rounded-full mb-4.5">
          <Star size={10} color="#a16207" fill="#a16207" />
          <Text className="text-xs font-semibold text-[#a16207]">Team Lead</Text>
        </View>

        <View className="flex-row gap-2.5 w-full">
          <Pressable
            onPress={() => Linking.openURL(`tel:${teamLead.phone.replace(/[^0-9+]/g, '')}`)}
            className="flex-1 flex-row items-center justify-center gap-2 bg-[#2563eb] rounded-[10px] py-3"
          >
            <Phone size={15} color="#ffffff" />
            <Text className="text-white text-sm font-semibold">Call</Text>
          </Pressable>
          <Pressable onPress={viewOnMap} className="flex-1 flex-row items-center justify-center gap-2 bg-[#f3f4f6] rounded-[10px] py-3">
            <MapPin size={15} color="#1f2937" />
            <Text className="text-[#1f2937] text-sm font-semibold">View on Map</Text>
          </Pressable>
        </View>

        <Pressable onPress={() => navigation.goBack()} className="w-full py-3 mt-1">
          <Text className="text-center text-[#6b7280] text-[13.5px]">Close</Text>
        </Pressable>
      </View>
    </View>
  );
}
