import { FullMissionDto, MissionCreatePatchDto, MissionDetailsPatchDto, MissionPatchDto, UserPatchDto } from "@/client-side.Commons/dataLayer/open-api";
import { ScreenProps } from "@/navigator/pages-config";
import { useEffect, useRef } from "react";
import { ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, ScrollView, View } from 'react-native';
import { useKeyboardScrollPadding } from '@/app.Commons/helpers/use-keyboard-scroll-padding';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '@/app.Commons/components/controls/button';
import { BlueGradientBackground } from '@/components/ui/blue-gradient-background';
import { X } from '@/components/ui/icons';
import { Text } from '@/app.Commons/components/controls/text';
import { ControlField } from '@/app.Commons/components/form/control-field';
import { PhoneField } from '@/app.Commons/components/form/phone-field';
import { SubmitButton } from '@/app.Commons/components/form/submit-button';
import { MediaSelector } from '@/app.Commons/components/image/media-selector';
import { MapIconPicker } from '@/app.Commons/components/team/map-icon-picker';
import { useTranslation } from "react-i18next";
import { useForm } from 'react-hook-form';
import { useGetMyUser } from "@/client-side.Commons/dataLayer/api/user/myUserApi";
import { GlobalAlert } from "@/client-side.Commons/lib/global-alert";
import { getErrorMessage } from "@/client-side.Commons/dataLayer/core/apiError";
import { EditUser, EditUserGroupKey, EditUserHelper } from "@/client-side.Commons/dataLayer/model/user/edit-user";
import { BuildFormPatchValue } from "@/client-side.Commons/helpers/form-helper";
import { useCreateMissionMutation, useGetCreatingMissionQuery, usePatchCreatingMissionMutation } from "@/client-side.Commons/dataLayer/api/company/missionApi";
import { StartMediaUpload } from "@/app.Commons/services/media-uploader/mediaUploadService";
import { GlobalToast } from "@/client-side.Commons/lib/global-toast";
import { EditMissionDetails } from "@/client-side.Commons/dataLayer/model/mission/edit-mission-details";

export type EditCreatingMission = Omit<FullMissionDto, 'MissionDetails'> & {
    CreatorUser?: EditUser;
    MissionDetails?: EditMissionDetails;
}

export function CreateMissionPage({ navigation }: ScreenProps<'CreateMissionPage'>) {
  const { t } = useTranslation();
  const keyboardPadding = useKeyboardScrollPadding();
  const insets = useSafeAreaInsets();
  const myUser = useGetMyUser();
  const creatingMissionQuery = useGetCreatingMissionQuery();
  const [createMissionMutation] = useCreateMissionMutation();
  const [patchCreatingMission] = usePatchCreatingMissionMutation();

  const isSubmittingRef = useRef(false);
  const loadErrorShownRef = useRef(false);

  const {
    control,
    handleSubmit,
    reset,
    formState: { dirtyFields, isSubmitting },
  } = useForm<EditCreatingMission>({

  });

  // "Loaded" means the request succeeded - creatingTeam.data is null (not an error) when the
  // user has no team in progress yet, so the data itself can't be used to tell.
  const isLoaded = myUser.isSuccess && creatingMissionQuery.isSuccess;
  const loadError = myUser.error ?? creatingMissionQuery.error;
  const isLoading = !isLoaded && !loadError;

  const fieldsEditable = isLoaded && !isSubmitting;

  // A failed load leaves nothing to edit: tell the user, and send them back to the initial page
  // once they close the alert.
  useEffect(() => {
    // Only the first error is shown; a second failing query must not stack another alert.
    if (!loadError || loadErrorShownRef.current) return;
    loadErrorShownRef.current = true;
    GlobalAlert.ShowError(getErrorMessage(loadError), t('Could not load the team data'), undefined, () =>
      navigation.replace('FirstChoicePage')
    );
  }, [loadError, navigation, t]);

  useEffect(() => {
    if (!isLoaded) return;
    const creatorUser = { ...myUser.data } as EditUser;
    EditUserHelper.PrepareMediasToEdit(creatorUser);
    reset({ ...(creatingMissionQuery.data ?? {}), CreatorUser: creatorUser });
  }, [isLoaded, myUser.data, creatingMissionQuery.data, reset]);

  const onSubmit = handleSubmit(async (values) => {
    if (isSubmittingRef.current) return;
    isSubmittingRef.current = true;
    try {
      console.log(`CreateMissionPage::onSubmit values`, values);
      const patch = {} as MissionCreatePatchDto;
      patch.Mission = BuildFormPatchValue<MissionPatchDto>(values.Mission, dirtyFields.Mission);
      patch.MissionDetails = BuildFormPatchValue<MissionDetailsPatchDto>(values.MissionDetails, dirtyFields.MissionDetails);
      //const { Medias: _photoDirty, ...creatorUserDirty } = dirtyFields.CreatorUser ?? {};
      patch.CreatorUser = BuildFormPatchValue<UserPatchDto>(values.CreatorUser, dirtyFields.CreatorUser);
      console.log(`CreateMissionPage::onSubmit patch`, patch);
      const missionId = creatingMissionQuery.data?.Mission?.Id;
      if (missionId) {
        await patchCreatingMission({ missionId, patch }).unwrap();
        GlobalToast.ShowSuccess(t('Team updated'));
      }
      else {
        const createdMissionId = await createMissionMutation(patch).unwrap();
        console.log(`CreateMissionPage::onSubmit created mission`, createdMissionId);
        GlobalToast.ShowSuccess(t('Team created'));
      }
      reset(values);
      // The patch is nested per entity, so each section carries its own InsertMedias.
      StartMediaUpload(patch.CreatorUser);
      StartMediaUpload(patch.MissionDetails);
      
      navigation.navigate('MissionSettingsPage');
    } catch (e) {
      console.warn(`CreateMissionPage::onSubmit failed`, e);
      // unwrap() rejects with the RTK error, whose body carries the server's description of what
      // went wrong (validation message, ProblemDetails detail...) - show that, not a generic text.
      GlobalAlert.ShowError(getErrorMessage(e, t('Unknown error')), t('Could not create the team'));
    } finally {
      isSubmittingRef.current = false;
    }
  });

  return (
    <BlueGradientBackground>
    <KeyboardAvoidingView
      style={{ flex: 1, justifyContent: 'center', paddingHorizontal: 20, paddingTop: insets.top + 16, paddingBottom: insets.bottom + 16 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={0}
    >
      <View className="overflow-hidden rounded-[20px] bg-card shadow-lg" style={{ maxHeight: '100%' }}>
      <View className="items-center justify-center px-12 pb-1 pt-4">
        <Text className="text-center text-xl font-semibold text-card-foreground">{t('Team Setup')}</Text>
        <Pressable
          className="absolute right-3 top-3 h-9 w-9 items-center justify-center"
          hitSlop={8}
          onPress={() => navigation.replace('FirstChoicePage')}
          disabled={isSubmitting}
          accessibilityRole="button"
          accessibilityLabel={t('Close')}
        >
          <X size={22} className="text-muted-foreground" />
        </Pressable>
      </View>
      <ScrollView contentContainerStyle={{ paddingBottom: keyboardPadding }}
        contentContainerClassName="gap-2.5 p-4"
        keyboardShouldPersistTaps="handled"
      >
        {isLoading && (
          <View className="flex-row items-center gap-2">
            <ActivityIndicator size="small" />
            <Text className="text-sm text-muted-foreground">{t('Loading')}</Text>
          </View>
        )}

        <ControlField
          control={control}
          name="Mission.Name"
          label={t('Team Name')}
          labelClassName="native:text-sm font-bold"
          editable={fieldsEditable}
          rules={{ validate: (v) => !!String(v ?? '').trim() || t('Team name is required') }}
        />
        <ControlField
          control={control}
          name="MissionDetails.IncidentName"
          label={t('Incident Name')}
          labelClassName="native:text-sm font-bold"
          editable={fieldsEditable}
        />
        <ControlField
          control={control}
          name="CreatorUser.FirstName"
          label={t('First Name')}
          labelClassName="native:text-sm font-bold"
          editable={fieldsEditable}
          rules={{ validate: (v) => !!String(v ?? '').trim() || t('First name is required') }}
        />
        <ControlField
          control={control}
          name="CreatorUser.LastName"
          label={t('Last Name')}
          labelClassName="native:text-sm font-bold"
          editable={fieldsEditable}
        />
        <PhoneField
          control={control}
          name="CreatorUser.Phone"
          label={t('Phone Number')}
          labelClassName="native:text-sm font-bold"
          editable={fieldsEditable}
        />
        {/* Shown to match the design, but its value is not part of the create request. */}
        <MediaSelector
          control={control}
          name="CreatorUser.Medias"
          label={t('Profile Photo')}
          labelClassName="native:text-sm font-bold"
          groupKey={EditUserGroupKey.Avatar}
          singleMode
          variant="avatar"
          hideVideo
          readOnly={!fieldsEditable}
        />
        <MapIconPicker control={control} name="CreatorUser.IconKeyOnMap" label={t('Map Icon')} labelClassName="native:text-sm font-bold" editable={fieldsEditable} />

        <View className="flex-row gap-3">
          <Button variant="secondary" className="flex-1" onPress={() => navigation.replace('FirstChoicePage')} disabled={isSubmitting}>
            <Text>{t('Back')}</Text>
          </Button>
          <SubmitButton
            className="flex-1"
            onPress={() => onSubmit()}
            isSubmitting={isSubmitting}
            disabled={!fieldsEditable}
          >
            <Text>{creatingMissionQuery.data?.Mission?.Id ? t('Save') : t('Create')}</Text>
          </SubmitButton>
        </View>
      </ScrollView>
      </View>
    </KeyboardAvoidingView>
    </BlueGradientBackground>
  );
}