// join-code
import * as React from 'react';
import { Pressable, View } from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { QrCode } from 'lucide-react-native';
import { Text } from '@/app.Commons/controls/text';
import { Label } from '@/app.Commons/controls/label';
import { Input } from '@/app.Commons/controls/input';
import { SubmitButton } from '@/app.Commons/controls/form/submit-button';
import { OnboardCardShell } from '@/design-analisis/pages/onboarding/onboard-card-shell';
import { useBltSession } from '@/design-analisis/dataLayer/hooks/bltSessionContext';
import type { JoinCodeFormValues } from '@/design-analisis/dataLayer/model/bltFormValues';
import { BLT_STYLES } from '@/design-analisis/uiColorScheme/styles';
import type { NavigatorPages } from '@/navigator/pages-config';

export function JoinTeamCodePage() {
  const navigation = useNavigation<NativeStackNavigationProp<NavigatorPages>>();
  const { state, actions } = useBltSession();

  const form = useForm<JoinCodeFormValues>({ defaultValues: { joinCode: '' } });

  // BltQrScanModal writes the scanned value into state.scannedCode rather than a
  // route param, so this page (its opener) doesn't need to be re-mounted to pick it up.
  React.useEffect(() => {
    if (state.scannedCode) {
      form.setValue('joinCode', state.scannedCode);
      actions.setScannedCode(null);
    }
  }, [state.scannedCode, form, actions]);

  const onSubmit = form.handleSubmit((values) => {
    actions.joinTeam({ code: values.joinCode.trim().toUpperCase() || actions.generateCode(), teamName: 'Blue Locate Tactical' });
    navigation.reset({ index: 0, routes: [{ name: 'BltMainPage' }] });
  });

  return (
    <OnboardCardShell onClose={() => navigation.navigate('BltChoosePage')}>
      <View>
        <Label nativeID="joinCode">Enter Team Join Code</Label>
        <Controller
          control={form.control}
          name="joinCode"
          render={({ field: { onChange, value } }) => (
            <Input
              aria-labelledby="joinCode"
              value={value}
              onChangeText={(t) => onChange(t.toUpperCase())}
              placeholder="Enter code"
              maxLength={8}
              autoCapitalize="characters"
              className="mt-1.5 text-center text-[19px] font-bold tracking-[3px]"
            />
          )}
        />
        <Text className={BLT_STYLES.helperText}>Enter the 8-character code</Text>
      </View>

      <View className="flex-row items-center gap-2.5">
        <View className="flex-1 h-px bg-[#d1d5db]" />
        <Text className="text-xs text-[#6b7280]">OR</Text>
        <View className="flex-1 h-px bg-[#d1d5db]" />
      </View>

      <Pressable
        onPress={() => navigation.navigate('BltQrScanModal')}
        className="w-full flex-row items-center justify-center gap-2 border-2 border-[#2563eb] rounded-[10px] py-3"
      >
        <QrCode size={17} color="#2563eb" />
        <Text className="text-[#2563eb] text-sm font-semibold">Scan QR Code</Text>
      </Pressable>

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
