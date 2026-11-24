// create-code
import * as React from 'react';
import { Pressable, View } from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Copy } from 'lucide-react-native';
import { Text } from '@/app.Commons/controls/text';
import { Label } from '@/app.Commons/controls/label';
import { Checkbox } from '@/app.Commons/controls/checkbox';
import { copyToClipboard } from '@/design-analisis/dataLayer/hooks/clipboard';
import { SelectField } from '@/design-analisis/controls/select-field';
import { QrCodePreview } from '@/design-analisis/controls/qr-code-preview';
import { OnboardCardShell } from '@/design-analisis/pages/onboarding/onboard-card-shell';
import { useBltSession } from '@/design-analisis/dataLayer/hooks/bltSessionContext';
import { CODE_EXPIRATION_OPTIONS, type CreateCodeFormValues } from '@/design-analisis/dataLayer/model/bltFormValues';
import { BLT_STYLES } from '@/design-analisis/uiColorScheme/styles';
import type { NavigatorPages } from '@/navigator/pages-config';

export function CreateTeamCodePage() {
  const navigation = useNavigation<NativeStackNavigationProp<NavigatorPages>>();
  const { state, actions } = useBltSession();

  const form = useForm<CreateCodeFormValues>({
    defaultValues: { codeExpiration: state.codeExpiration, requirePhotoID: state.onboardDraft.requirePhotoID },
  });

  const copyCode = () => copyToClipboard(state.generatedCode, 'Code');

  const onSubmit = form.handleSubmit((values) => {
    actions.setCodeExpiration(values.codeExpiration);
    actions.setRequirePhotoIdForTeam(values.requirePhotoID);
    navigation.navigate('BltTeamBriefPage');
  });

  return (
    <OnboardCardShell onClose={() => navigation.navigate('BltChoosePage')}>
      <View>
        <Label nativeID="code">Your Team Code</Label>
        <View className="flex-row gap-2 mt-1.5">
          <View className="flex-1 border border-[#d1d5db] rounded-lg bg-[#f9fafb] py-2.5 items-center">
            <Text className="text-[19px] font-bold tracking-[3px] text-[#111827]">{state.generatedCode}</Text>
          </View>
          <Pressable onPress={copyCode} className="px-3.5 justify-center bg-[#f3f4f6] rounded-lg active:bg-[#e5e7eb]">
            <Copy size={16} color="#374151" />
          </Pressable>
        </View>
        <Text className={BLT_STYLES.helperText}>Share this code with your pursuit team</Text>
      </View>

      <View className="border-2 border-[#d1d5db] rounded-[10px] p-3 items-center">
        <Text className="text-xs font-medium text-[#374151] mb-2">Scan to Join</Text>
        <QrCodePreview code={state.generatedCode} />
        <Text className="text-[11.5px] text-[#6b7280] mt-2">Code: {state.generatedCode}</Text>
      </View>

      <SelectField control={form.control} name="codeExpiration" label="Code Expiration" options={CODE_EXPIRATION_OPTIONS} />

      <Controller
        control={form.control}
        name="requirePhotoID"
        render={({ field: { onChange, value } }) => (
          <Pressable onPress={() => onChange(!value)} className="flex-row items-center gap-2">
            <Checkbox checked={!!value} onCheckedChange={onChange} />
            <Text className="text-[13px] font-medium text-[#374151] flex-1">Require members to upload photo ID.</Text>
          </Pressable>
        )}
      />

      <View className="flex-row gap-2.5 pt-2">
        <Pressable onPress={() => navigation.goBack()} className="flex-1 bg-[#e5e7eb] rounded-[10px] py-3 items-center">
          <Text className="text-[#1f2937] text-sm font-semibold">Back</Text>
        </Pressable>
        <Pressable onPress={() => onSubmit()} className="flex-1 bg-[#2563eb] rounded-[10px] py-3 items-center">
          <Text className="text-white text-sm font-semibold">Next</Text>
        </Pressable>
      </View>
    </OnboardCardShell>
  );
}
