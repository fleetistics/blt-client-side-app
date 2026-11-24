// join-info
import * as React from 'react';
import { Pressable, View } from 'react-native';
import { useForm } from 'react-hook-form';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Text } from '@/app.Commons/controls/text';
import { SubmitButton } from '@/app.Commons/controls/form/submit-button';
import { OnboardCardShell } from '@/design-analisis/pages/onboarding/onboard-card-shell';
import { OnboardInfoFormFields } from '@/design-analisis/pages/onboarding/onboard-info-form-fields';
import { useBltSession } from '@/design-analisis/dataLayer/hooks/bltSessionContext';
import type { OnboardInfoFormValues } from '@/design-analisis/dataLayer/model/bltFormValues';
import { BLT_STYLES } from '@/design-analisis/uiColorScheme/styles';
import type { NavigatorPages } from '@/navigator/pages-config';

// The source design's join-info "Next" handler calls doJoin() immediately without
// ever collecting a join code (join-code is a fully wired but orphaned screen — see
// navigator/pages-config.ts). That reads as a gap rather than an intentional
// shortcut, so this port fixes it by routing through BltJoinTeamCodePage instead,
// matching the create flow's own info -> code symmetry.
export function JoinTeamInfoPage() {
  const navigation = useNavigation<NativeStackNavigationProp<NavigatorPages>>();
  const { state, actions } = useBltSession();

  const form = useForm<OnboardInfoFormValues>({ defaultValues: state.onboardDraft });

  const onSubmit = form.handleSubmit((values) => {
    actions.setOnboardDraft(values);
    navigation.navigate('BltJoinTeamCodePage');
  });

  return (
    <OnboardCardShell onClose={() => navigation.navigate('BltChoosePage')}>
      <OnboardInfoFormFields control={form.control} showTeamFields={false} />

      <View className="flex-row gap-2.5 pt-2">
        <Pressable onPress={() => navigation.goBack()} className="flex-1 bg-[#e5e7eb] rounded-[10px] py-3 items-center">
          <Text className="text-[#1f2937] text-sm font-semibold">Back</Text>
        </Pressable>
        <View className="flex-1">
          <SubmitButton onPress={() => onSubmit()} isSubmitting={form.formState.isSubmitting} className={BLT_STYLES.primaryButton}>
            <Text className={BLT_STYLES.primaryButtonText}>Join Team</Text>
          </SubmitButton>
        </View>
      </View>
    </OnboardCardShell>
  );
}
