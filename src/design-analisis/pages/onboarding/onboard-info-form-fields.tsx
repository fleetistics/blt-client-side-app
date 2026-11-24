import * as React from 'react';
import { View } from 'react-native';
import type { Control } from 'react-hook-form';
import { ControlField } from '@/app.Commons/controls/form/control-field';
import { MediaSelector } from '@/app.Commons/controls/image/media-selector';
import { Label } from '@/app.Commons/controls/label';
import { SelectField } from '@/design-analisis/controls/select-field';
import { UnitIconPicker } from '@/design-analisis/controls/unit-icon-picker';
import { COUNTRY_CODE_OPTIONS, type OnboardInfoFormValues } from '@/design-analisis/dataLayer/model/bltFormValues';

// Shared fields for the "create-info" / "join-info" onboarding steps in the source
// design — identical except create-info also collects Team Name + Incident Name.
export function OnboardInfoFormFields({
  control,
  showTeamFields,
  requirePhotoID,
}: {
  control: Control<OnboardInfoFormValues>;
  showTeamFields: boolean;
  requirePhotoID?: boolean;
}) {
  return (
    <>
      {showTeamFields && (
        <>
          <ControlField control={control} name="teamName" label="Team Name" />
          <ControlField control={control} name="incidentName" label="Incident Name" />
        </>
      )}

      <ControlField control={control} name="userName" label="Your Name" />

      <View className="gap-1.5">
        <Label nativeID="phone">Phone Number</Label>
        <View className="flex-row gap-2">
          <View className="w-[104px]">
            <SelectField control={control} name="countryCode" label="Country Code" options={COUNTRY_CODE_OPTIONS} />
          </View>
          <View className="flex-1">
            <ControlField control={control} name="phone" label="Number" />
          </View>
        </View>
      </View>

      <MediaSelector
        control={control}
        name="photoID"
        label={`Upload Photo ID${requirePhotoID ? ' *' : ''}`}
        singleMode
        hideVideo
        hideGallery={false}
      />

      <UnitIconPicker control={control} name="unitIcon" />
    </>
  );
}
