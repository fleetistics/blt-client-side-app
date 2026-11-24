import * as React from 'react';
import { View } from 'react-native';
import { Controller, type Control, type FieldPath, type FieldValues } from 'react-hook-form';
import { Input } from '@/app.Commons/controls/input';
import { Label } from '@/app.Commons/controls/label';

// A multiline counterpart to app.Commons/controls/form/control-field.tsx (which is
// single-line only) — the source design's TextAreaField (notes, descriptions, etc).
export function TextAreaField<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  rows = 3,
  editable = true,
  maxLength,
}: {
  control: Control<TFieldValues>;
  name: FieldPath<TFieldValues>;
  label: string;
  placeholder?: string;
  rows?: number;
  editable?: boolean;
  maxLength?: number;
}) {
  return (
    <View className="gap-1.5">
      {label && <Label nativeID={name}>{label}</Label>}
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            aria-labelledby={name}
            value={(value as string | null | undefined) ?? ''}
            onChangeText={onChange}
            onBlur={onBlur}
            editable={editable}
            placeholder={placeholder}
            multiline
            numberOfLines={rows}
            maxLength={maxLength}
            textAlignVertical="top"
            style={{ minHeight: rows * 20 + 16, paddingTop: 8 }}
          />
        )}
      />
    </View>
  );
}
