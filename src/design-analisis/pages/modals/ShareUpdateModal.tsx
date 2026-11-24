// showShare
import * as React from 'react';
import { Pressable, View } from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Text } from '@/app.Commons/controls/text';
import { Input } from '@/app.Commons/controls/input';
import { SubmitButton } from '@/app.Commons/controls/form/submit-button';
import { MediaSelector } from '@/app.Commons/controls/image/media-selector';
import { useBltSession } from '@/design-analisis/dataLayer/hooks/bltSessionContext';
import { mediaListToUrls } from '@/design-analisis/dataLayer/hooks/mediaHelpers';
import type { ShareUpdateFormValues } from '@/design-analisis/dataLayer/model/bltFormValues';
import { BLT_STYLES } from '@/design-analisis/uiColorScheme/styles';
import type { NavigatorPages } from '@/navigator/pages-config';

export function ShareUpdateModal() {
  const navigation = useNavigation<NativeStackNavigationProp<NavigatorPages>>();
  const { actions } = useBltSession();

  const form = useForm<ShareUpdateFormValues>({ defaultValues: { text: '', images: [] } });

  const close = () => navigation.goBack();

  const onSubmit = form.handleSubmit((values) => {
    const text = values.text.trim();
    const images = mediaListToUrls(values.images);
    if (!text && images.length === 0) return;
    actions.setShareText(text);
    actions.setShareImages(images);
    actions.sendShare();
    navigation.goBack();
  });

  return (
    <View className={BLT_STYLES.modalOverlay}>
      <View className={BLT_STYLES.modalCard}>
        <Text className="text-base font-semibold text-[#111827] mb-3">Share Update</Text>

        <Controller
          control={form.control}
          name="text"
          render={({ field: { onChange, value } }) => (
            <Input
              value={value}
              onChangeText={(t) => onChange(t.slice(0, 300))}
              multiline
              numberOfLines={4}
              maxLength={300}
              placeholder="What's happening? (max 300 characters)"
              textAlignVertical="top"
              style={{ minHeight: 90, paddingTop: 10 }}
            />
          )}
        />

        <Text className="text-[11px] text-[#6b7280] text-right mt-1 mb-2.5">{form.watch('text').length}/300</Text>

        <MediaSelector control={form.control} name="images" label="Photos (up to 3)" hideVideo />

        <View className="flex-row gap-2.5 mt-3.5">
          <Pressable onPress={close} className="flex-1 bg-[#e5e7eb] rounded-[10px] py-3 items-center">
            <Text className="text-[#1f2937] text-sm font-semibold">Cancel</Text>
          </Pressable>
          <View className="flex-1">
            <SubmitButton onPress={() => onSubmit()} isSubmitting={form.formState.isSubmitting} className={BLT_STYLES.primaryButton}>
              <Text className={BLT_STYLES.primaryButtonText}>Share</Text>
            </SubmitButton>
          </View>
        </View>
      </View>
    </View>
  );
}
