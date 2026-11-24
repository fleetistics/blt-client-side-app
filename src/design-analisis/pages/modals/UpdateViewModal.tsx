// viewing
import * as React from 'react';
import { Pressable, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { X } from 'lucide-react-native';
import { Text } from '@/app.Commons/controls/text';
import { Input } from '@/app.Commons/controls/input';
import { useBltSession } from '@/design-analisis/dataLayer/hooks/bltSessionContext';
import { useViewingUpdate } from '@/design-analisis/dataLayer/hooks/useUpdatesFeed';
import { BLT_STYLES } from '@/design-analisis/uiColorScheme/styles';
import type { NavigatorPages } from '@/navigator/pages-config';

export function UpdateViewModal() {
  const navigation = useNavigation<NativeStackNavigationProp<NavigatorPages>>();
  const { state, actions } = useBltSession();
  const update = useViewingUpdate();

  const close = () => {
    actions.setViewingUpdateId(null);
    navigation.goBack();
  };

  const send = () => {
    if (!state.replyText.trim()) return;
    actions.sendReply();
    navigation.goBack();
  };

  if (!update) return null;

  return (
    <View className={BLT_STYLES.modalOverlay}>
      <View className={BLT_STYLES.modalCard}>
        <View className="flex-row items-center justify-between mb-2.5">
          <Text className="text-base font-semibold text-[#111827]">Message from {update.author || 'Unknown'}</Text>
          <Pressable onPress={close}>
            <X size={16} color="#9ca3af" />
          </Pressable>
        </View>

        <View className="bg-[#f3e8ff] border border-[#d8b4fe] rounded-[10px] p-3 mb-3">
          <Text className="text-[13.5px] text-[#1f2937]">{update.fullMessage || update.message}</Text>
          <Text className="text-[11px] text-[#6b7280] mt-1.5">{update.time}</Text>
        </View>

        <Input
          value={state.replyText}
          onChangeText={actions.setReplyText}
          multiline
          numberOfLines={4}
          maxLength={300}
          placeholder="Type a reply (max 300 characters)..."
          textAlignVertical="top"
          style={{ minHeight: 90, paddingTop: 10 }}
        />
        <Text className="text-[11px] text-[#6b7280] text-right mt-1 mb-3">{state.replyText.length}/300</Text>

        <View className="flex-row gap-2.5">
          <Pressable onPress={close} className="flex-1 bg-[#e5e7eb] rounded-[10px] py-3 items-center">
            <Text className="text-[#1f2937] text-sm font-semibold">Cancel</Text>
          </Pressable>
          <Pressable onPress={send} className="flex-1 bg-[#2563eb] rounded-[10px] py-3 items-center">
            <Text className="text-white text-sm font-semibold">Send Reply</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
