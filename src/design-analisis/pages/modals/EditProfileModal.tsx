// showEdit
import * as React from 'react';
import { Pressable, View } from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Text } from '@/app.Commons/controls/text';
import { ControlField } from '@/app.Commons/controls/form/control-field';
import { SubmitButton } from '@/app.Commons/controls/form/submit-button';
import { MediaSelector } from '@/app.Commons/controls/image/media-selector';
import { Checkbox } from '@/app.Commons/controls/checkbox';
import { UnitIconPicker } from '@/design-analisis/controls/unit-icon-picker';
import { useBltSession } from '@/design-analisis/dataLayer/hooks/bltSessionContext';
import { mediaToUrl, urlToMedia } from '@/design-analisis/dataLayer/hooks/mediaHelpers';
import type { EditProfileFormValues } from '@/design-analisis/dataLayer/model/bltFormValues';
import { BLT_STYLES } from '@/design-analisis/uiColorScheme/styles';
import type { NavigatorPages } from '@/navigator/pages-config';

export function EditProfileModal() {
  const navigation = useNavigation<NativeStackNavigationProp<NavigatorPages>>();
  const { state, actions } = useBltSession();

  const form = useForm<EditProfileFormValues>({
    defaultValues: {
      epName: state.userName,
      epPhone: state.userPhone,
      unitIcon: state.myUnitIcon,
      epAutoFill: state.epAutoFill,
      profilePhoto: urlToMedia(state.profilePhoto),
    },
  });

  const close = () => navigation.goBack();

  const save = form.handleSubmit((values) => {
    actions.saveProfile({
      epName: values.epName,
      epPhone: values.epPhone,
      unitIcon: values.unitIcon,
      epAutoFill: values.epAutoFill,
      profilePhoto: mediaToUrl(values.profilePhoto),
    });
    navigation.goBack();
  });

  return (
    <View className={BLT_STYLES.modalOverlay}>
      <View className={BLT_STYLES.modalCard}>
        <Text className="text-base font-semibold text-[#111827] mb-3.5">Edit Profile</Text>

        <View className="gap-2.5 mb-3.5">
          <MediaSelector control={form.control} name="profilePhoto" label="Profile Photo" singleMode hideVideo hideGallery={false} />
          <ControlField control={form.control} name="epName" label="Name" />
          <ControlField control={form.control} name="epPhone" label="Cell Phone Number" />
          <UnitIconPicker control={form.control} name="unitIcon" />

          <Controller
            control={form.control}
            name="epAutoFill"
            render={({ field: { onChange, value } }) => (
              <Pressable onPress={() => onChange(!value)} className="flex-row items-center gap-2">
                <Checkbox checked={!!value} onCheckedChange={onChange} />
                <Text className="text-[13px] text-[#374151]">Auto fill data on startup</Text>
              </Pressable>
            )}
          />
        </View>

        <View className="flex-row gap-2.5">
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
