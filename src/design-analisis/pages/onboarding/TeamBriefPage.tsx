// brief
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
import { mediaToUrl } from '@/design-analisis/dataLayer/hooks/mediaHelpers';
import { EMPTY_TEAM_BRIEF, type TeamBriefFormValues } from '@/design-analisis/dataLayer/model/teamBriefDto';
import { BLT_STYLES } from '@/design-analisis/uiColorScheme/styles';
import type { NavigatorPages } from '@/navigator/pages-config';

export function TeamBriefPage() {
  const navigation = useNavigation<NativeStackNavigationProp<NavigatorPages>>();
  const { state, actions } = useBltSession();

  const form = useForm<TeamBriefFormValues>({ defaultValues: { ...EMPTY_TEAM_BRIEF, photo: [] } });

  const closeToChoose = () => navigation.navigate('BltChoosePage');

  const enterApp = (brief: TeamBriefFormValues | null) => {
    actions.joinTeam({
      code: state.generatedCode,
      teamName: state.onboardDraft.teamName,
      incidentName: state.onboardDraft.incidentName,
      brief: brief ? { ...brief, photo: mediaToUrl(brief.photo) } : null,
    });
    navigation.reset({ index: 0, routes: [{ name: 'BltMainPage' }] });
  };

  const skip = () => enterApp(null);
  const save = form.handleSubmit((values) => enterApp(values));

  return (
    <View className="flex-1 bg-[#1e40af] items-center justify-center px-4.5 py-9">
      <View className="w-full bg-white rounded-2xl p-5 relative" style={{ maxHeight: '100%' }}>
        <Pressable onPress={closeToChoose} className="absolute top-3 right-3 z-10 p-1.5 rounded-full active:bg-[#f3f4f6]">
          <X size={18} color="#4b5563" />
        </Pressable>

        <View className="flex-row items-center justify-between border-b border-[#e5e7eb] pb-2.5 pr-7 mb-1">
          <Text className="text-[19px] font-bold text-[#1f2937]">Team Brief</Text>
          <Pressable onPress={skip}>
            <Text className="text-[13px] font-medium text-[#2563eb]">skip</Text>
          </Pressable>
        </View>

        <ScrollView contentContainerClassName="gap-2.5 pt-1 pb-1" showsVerticalScrollIndicator={false}>
          <TeamBriefFormFields control={form.control} />
        </ScrollView>

        <View className="flex-row gap-2 pt-2.5 border-t border-[#e5e7eb] mt-1">
          <Pressable onPress={closeToChoose} className="flex-1 bg-[#e5e7eb] rounded-[10px] py-2.5 items-center">
            <Text className="text-[#1f2937] text-sm font-semibold">Exit</Text>
          </Pressable>
          <Pressable onPress={skip} className="flex-1 bg-[#9ca3af] rounded-[10px] py-2.5 items-center">
            <Text className="text-white text-sm font-semibold">Skip</Text>
          </Pressable>
          <View className="flex-1">
            <SubmitButton onPress={() => save()} isSubmitting={form.formState.isSubmitting} className={`${BLT_STYLES.primaryButton} !py-2.5`}>
              <Text className={BLT_STYLES.primaryButtonText}>Save</Text>
            </SubmitButton>
          </View>
        </View>
      </View>
    </View>
  );
}
