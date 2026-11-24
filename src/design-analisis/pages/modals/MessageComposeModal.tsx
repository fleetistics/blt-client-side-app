// messaging
import * as React from 'react';
import { Pressable, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Text } from '@/app.Commons/controls/text';
import { Input } from '@/app.Commons/controls/input';
import { useBltSession } from '@/design-analisis/dataLayer/hooks/bltSessionContext';
import { useAllTeamMembers } from '@/design-analisis/dataLayer/hooks/useTeamMembers';
import { BLT_STYLES } from '@/design-analisis/uiColorScheme/styles';
import type { NavigatorPages } from '@/navigator/pages-config';

export function MessageComposeModal() {
  const navigation = useNavigation<NativeStackNavigationProp<NavigatorPages>>();
  const { state, actions } = useBltSession();
  const members = useAllTeamMembers();

  const target = state.messagingTarget;
  const title =
    target === 'broadcast' ? 'Message All Users' : target ? `Message ${members.find((m) => m.id === target)?.name ?? ''}` : '';

  const close = () => {
    actions.setMessagingTarget(null);
    navigation.goBack();
  };

  const send = () => {
    if (!state.msgText.trim()) return;
    actions.sendMessage();
    navigation.goBack();
  };

  return (
    <View className={BLT_STYLES.modalOverlay}>
      <View className={BLT_STYLES.modalCard}>
        <Text className="text-base font-semibold text-[#111827] mb-3">{title}</Text>
        <Input
          value={state.msgText}
          onChangeText={actions.setMsgText}
          multiline
          numberOfLines={5}
          maxLength={300}
          placeholder="Type your message (max 300 characters)..."
          textAlignVertical="top"
          style={{ minHeight: 110, paddingTop: 10 }}
        />
        <Text className="text-[11px] text-[#6b7280] text-right mt-1 mb-3">{state.msgText.length}/300</Text>

        <View className="flex-row gap-2.5">
          <Pressable onPress={close} className="flex-1 bg-[#e5e7eb] rounded-[10px] py-3 items-center">
            <Text className="text-[#1f2937] text-sm font-semibold">Cancel</Text>
          </Pressable>
          <Pressable onPress={send} className="flex-1 bg-[#2563eb] rounded-[10px] py-3 items-center">
            <Text className="text-white text-sm font-semibold">Send</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
