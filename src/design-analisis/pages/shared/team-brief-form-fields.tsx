import * as React from 'react';
import { View } from 'react-native';
import type { Control } from 'react-hook-form';
import { ControlField } from '@/app.Commons/controls/form/control-field';
import { MediaSelector } from '@/app.Commons/controls/image/media-selector';
import { Text } from '@/app.Commons/controls/text';
import { SelectField } from '@/design-analisis/controls/select-field';
import { TextAreaField } from '@/design-analisis/controls/text-area-field';
import { RACE_OPTIONS, SEX_OPTIONS } from '@/design-analisis/dataLayer/model/bltFormValues';
import type { TeamBriefFormValues } from '@/design-analisis/dataLayer/model/teamBriefDto';

// Shared field list for the "Team Brief" form — used by both the onboarding
// TeamBriefPage and the in-app BriefEditModal (design-analisis/pages/onboarding
// and design-analisis/pages/modals respectively), which differ only in their
// surrounding chrome and submit actions.
export function TeamBriefFormFields({ control }: { control: Control<TeamBriefFormValues> }) {
  return (
    <>
      <ControlField control={control} name="name" label="Name" />
      <View className="flex-row gap-2">
        <View className="flex-1">
          <ControlField control={control} name="age" label="Age" />
        </View>
        <View className="flex-1">
          <SelectField control={control} name="sex" label="Sex" options={SEX_OPTIONS} />
        </View>
        <View className="flex-1">
          <SelectField control={control} name="race" label="Race" options={RACE_OPTIONS} />
        </View>
      </View>
      <TextAreaField control={control} name="desc" label="Description" rows={2} />
      <ControlField control={control} name="lastLocation" label="Last Location" />
      <View className="flex-row gap-2">
        <View className="flex-1">
          <ControlField control={control} name="lastDateSeen" label="Last Date Seen" />
        </View>
        <View className="flex-1">
          <ControlField control={control} name="lastSeenTime" label="Last Seen Time" />
        </View>
      </View>
      <ControlField control={control} name="vehicle" label="Vehicle Description" />
      <ControlField control={control} name="plate" label="License Plate" />
      <ControlField control={control} name="weapons" label="Weapons" />
      <TextAreaField control={control} name="features" label="Unique Features" rows={2} />
      <TextAreaField control={control} name="instructions" label="Special Instructions" rows={2} />

      <View className="border-t border-[#e5e7eb] pt-2.5 gap-2.5">
        <Text className="text-[13px] font-semibold text-[#1f2937]">Raid Details</Text>
        <ControlField control={control} name="rally" label="Rally Point & Time" />
        <ControlField control={control} name="raidAddr" label="Raid Address & Time" />
      </View>

      <TextAreaField control={control} name="notes" label="Notes" rows={3} />

      <MediaSelector control={control} name="photo" label="Suspect Photo" singleMode hideVideo hideGallery={false} />

      <View className="border-t border-[#e5e7eb] pt-2.5 gap-2.5">
        <Text className="text-[13px] font-semibold text-[#1f2937]">Team Lead</Text>
        <ControlField control={control} name="teamLeadName" label="Team Lead Name" />
        <View className="flex-row gap-2">
          <View className="flex-1">
            <ControlField control={control} name="teamLeadPhone" label="Phone" />
          </View>
          <View className="flex-1">
            <ControlField control={control} name="teamLeadEmail" label="Email" />
          </View>
        </View>
        <TextAreaField control={control} name="teamLeadNotes" label="Notes" rows={2} />
      </View>
    </>
  );
}
