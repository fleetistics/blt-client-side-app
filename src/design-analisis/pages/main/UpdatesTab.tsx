// updates (activeView === 'updates', inside the "app" screen)
import * as React from 'react';
import { ScrollView, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Text } from '@/app.Commons/controls/text';
import { BltCard } from '@/design-analisis/controls/card';
import { UpdateFeedRow } from '@/design-analisis/controls/update-feed-row';
import { useBltSession } from '@/design-analisis/dataLayer/hooks/bltSessionContext';
import { useUpdatesFeed } from '@/design-analisis/dataLayer/hooks/useUpdatesFeed';
import type { NavigatorPages } from '@/navigator/pages-config';

export function UpdatesTab() {
  const navigation = useNavigation<NativeStackNavigationProp<NavigatorPages>>();
  const { actions } = useBltSession();
  const { updates } = useUpdatesFeed();

  const openUpdate = (id: string) => {
    actions.markUpdateRead(id);
    actions.setViewingUpdateId(id);
    navigation.navigate('BltUpdateViewModal');
  };

  return (
    <ScrollView className="flex-1" contentContainerClassName="p-4">
      <BltCard>
        <Text className="text-base font-semibold text-[#111827] mb-3">All Updates</Text>
        <View className="gap-2.5">
          {updates.map((u) => (
            <UpdateFeedRow key={u.id} item={u} onPress={() => openUpdate(u.id)} />
          ))}
        </View>
      </BltCard>
    </ScrollView>
  );
}
