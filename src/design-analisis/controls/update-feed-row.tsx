import * as React from 'react';
import { Image, Pressable, View } from 'react-native';
import { AlertTriangle, CircleCheck, Info, MessageSquare, TriangleAlert, User } from 'lucide-react-native';
import { Text } from '@/app.Commons/controls/text';
import { updateTypeVisual } from '@/design-analisis/dataLayer/hooks/useUpdatesFeed';
import type { UpdateFeedItemDto } from '@/design-analisis/dataLayer/model/updateFeedDto';

const TYPE_ICONS: Record<UpdateFeedItemDto['type'], React.ComponentType<{ size?: number; color?: string }>> = {
  info: Info,
  success: CircleCheck,
  warning: TriangleAlert,
  emergency: AlertTriangle,
  message: MessageSquare,
  user: User,
};

/** One row in the Home "Recent Updates" preview or the full Updates tab list. */
export function UpdateFeedRow({ item, onPress, truncate }: { item: UpdateFeedItemDto; onPress?: () => void; truncate?: boolean }) {
  const visual = updateTypeVisual(item.type);
  const Icon = TYPE_ICONS[item.type];
  const isMessage = item.type === 'message';
  const rawText = isMessage && item.fullMessage ? item.fullMessage : item.message;
  const overLimit = truncate && isMessage && item.fullMessage && item.fullMessage.length > 120;
  const text = overLimit ? item.fullMessage!.slice(0, 120) + '...' : rawText;

  const Wrapper = isMessage ? Pressable : View;

  return (
    <Wrapper
      onPress={isMessage ? onPress : undefined}
      className="flex-row gap-2.5 rounded-[10px] p-3"
      style={{ backgroundColor: visual.bg, borderWidth: item.isUnread ? 2 : 1, borderColor: visual.borderColor }}
    >
      <Icon size={15} color={visual.iconColor} />
      <View className="flex-1 min-w-0">
        <Text className="text-[13px] text-[#1f2937]">{text}</Text>
        {item.author && <Text className="text-[11.5px] text-[#4b5563] mt-0.5">— {item.author}</Text>}
        {!!item.images?.length && (
          <View className="flex-row gap-2 mt-2">
            {item.images.map((src, i) => (
              <Image key={i} source={{ uri: src }} className="w-[58px] h-[58px] rounded-lg border border-[#d1d5db]" />
            ))}
          </View>
        )}
        <View className="flex-row items-center flex-wrap gap-1.5 mt-0.5">
          <Text className="text-[11px] text-[#6b7280]">{item.time}</Text>
          {item.isUnread && (
            <View className="rounded-full bg-[#9333ea] px-2 py-0.5">
              <Text className="text-[10.5px] font-medium text-white">Unread</Text>
            </View>
          )}
          {overLimit && <Text className="text-[11px] font-medium text-[#9333ea]">Tap to view full message</Text>}
        </View>
      </View>
    </Wrapper>
  );
}
