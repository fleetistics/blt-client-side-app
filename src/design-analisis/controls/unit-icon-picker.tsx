import * as React from 'react';
import { Pressable, View } from 'react-native';
import { Controller, type Control, type FieldPath, type FieldValues } from 'react-hook-form';
import { Text } from '@/app.Commons/controls/text';
import { Label } from '@/app.Commons/controls/label';
import { UNIT_ICON_OPTIONS, type UnitIconId } from '@/design-analisis/dataLayer/model/teamMemberDto';
import { MapUnitIcon } from '@/components/map/map-unit-icon';

// "Map Icon" grid from the onboarding info / edit-profile screens in the source
// design — no equivalent exists in app.Commons/controls, so it lives here.
export function UnitIconPicker<TFieldValues extends FieldValues>({
  control,
  name,
  label = 'Map Icon',
}: {
  control: Control<TFieldValues>;
  name: FieldPath<TFieldValues>;
  label?: string;
}) {
  return (
    <View className="gap-1.5">
      {label && <Label nativeID={name}>{label}</Label>}
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, value } }) => (
          <View className="flex-row flex-wrap gap-2">
            {UNIT_ICON_OPTIONS.map((opt) => {
              const active = value === opt.id;
              return (
                <Pressable
                  key={opt.id}
                  onPress={() => onChange(opt.id)}
                  className="items-center gap-1 rounded-[10px] border-2 px-1 py-2"
                  style={{
                    width: '31%',
                    borderColor: active ? '#2563eb' : '#e5e7eb',
                    backgroundColor: active ? '#eff6ff' : '#ffffff',
                  }}
                >
                  <View className="h-[17px] items-center justify-end">
                    <MapUnitIcon id={opt.id as UnitIconId} size={17} color={active ? '#2563eb' : '#4b5563'} />
                  </View>
                  <Text className="text-[10.5px] font-semibold" style={{ color: active ? '#1d4ed8' : '#374151' }}>
                    {opt.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        )}
      />
    </View>
  );
}
