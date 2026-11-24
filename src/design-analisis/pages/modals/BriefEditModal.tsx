// showBriefEdit
import * as React from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { useForm } from 'react-hook-form';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { X } from 'lucide-react-native';
import { Text } from '@/app.Commons/controls/text';
import { SubmitButton } from '@/app.Commons/controls/form/submit-button';
import { TeamBriefFormFields } from '@/design-analisis/pages/shared/team-brief-form-fields';
import { useBltSession } from '@/design-analisis/dataLayer/hooks/bltSessionContext';
import { mediaToUrl, urlToMedia } from '@/design-analisis/dataLayer/hooks/mediaHelpers';
import { EMPTY_TEAM_BRIEF, type TeamBriefFormValues } from '@/design-analisis/dataLayer/model/teamBriefDto';
import { BLT_STYLES } from '@/design-analisis/uiColorScheme/styles';
import type { NavigatorPages } from '@/navigator/pages-config';

export function BriefEditModal() {
  const navigation = useNavigation<NativeStackNavigationProp<NavigatorPages>>();
  const { state, actions } = useBltSession();

  const existing = state.brief ?? EMPTY_TEAM_BRIEF;
  const form = useForm<TeamBriefFormValues>({ defaultValues: { ...existing, photo: urlToMedia(existing.photo) } });

  const close = () => navigation.goBack();

  const save = form.handleSubmit((values) => {
    actions.saveBrief({ ...values, photo: mediaToUrl(values.photo) });
    navigation.goBack();
  });

  return (
    <View className={BLT_STYLES.modalOverlay}>
      <View className={`${BLT_STYLES.modalCard} max-h-[90%]`}>
        <View className="flex-row items-center justify-between mb-3">
          <Text className="text-base font-semibold text-[#111827]">Edit Team Brief</Text>
          <Pressable onPress={close}>
            <X size={16} color="#9ca3af" />
          </Pressable>
        </View>

        <ScrollView contentContainerClassName="gap-2.5" showsVerticalScrollIndicator={false}>
          <TeamBriefFormFields control={form.control} />
        </ScrollView>

        <View className="flex-row gap-2.5 pt-3">
          <Pressable onPress={close} className="flex-1 bg-[#e5e7eb] rounded-[10px] py-3 items-center">
            <Text className="text-[#1f2937] text-sm font-semibold">Cancel</Text>
          </Pressable>
          <View className="flex-1">
            <SubmitButton onPress={() => save()} isSubmitting={form.formState.isSubmitting} className={BLT_STYLES.primaryButton}>
              <Text className={BLT_STYLES.primaryButtonText}>Save</Text>
            </SubmitButton>
          </View>
        </View>
      </View>
    </View>
  );
}
