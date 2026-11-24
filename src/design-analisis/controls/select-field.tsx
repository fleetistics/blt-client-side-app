import * as React from 'react';
import { Modal, Pressable, View } from 'react-native';
import { Controller, type Control, type FieldPath, type FieldValues } from 'react-hook-form';
import { ChevronDown } from 'lucide-react-native';
import { Text } from '@/app.Commons/controls/text';
import { Label } from '@/app.Commons/controls/label';

export type SelectOption = { value: string; label: string };

// Plain-JS dropdown standing in for the source design's HTML <select> — RN has no
// built-in equivalent and app.Commons/controls doesn't have one either, so this
// avoids pulling in a native picker dependency (which would need a pod/gradle
// rebuild) in favor of a Modal + option list.
export function SelectField<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  options,
  editable = true,
}: {
  control: Control<TFieldValues>;
  name: FieldPath<TFieldValues>;
  label: string;
  options: SelectOption[];
  editable?: boolean;
}) {
  const [open, setOpen] = React.useState(false);

  return (
    <View className="gap-1.5">
      {label && <Label nativeID={name}>{label}</Label>}
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, value } }) => {
          const current = options.find((o) => o.value === value);
          return (
            <>
              <Pressable
                disabled={!editable}
                onPress={() => setOpen(true)}
                className="native:h-12 h-10 flex-row items-center justify-between rounded-md border border-input bg-background px-3"
                style={!editable ? { opacity: 0.5 } : undefined}
              >
                <Text className={current?.label ? 'text-foreground' : 'text-muted-foreground'}>
                  {current?.label || 'Select'}
                </Text>
                <ChevronDown size={16} className="text-muted-foreground" color="#9ca3af" />
              </Pressable>

              <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
                <Pressable className="flex-1 bg-black/40 items-center justify-center p-6" onPress={() => setOpen(false)}>
                  <Pressable className="w-full max-h-[70%] rounded-xl bg-white overflow-hidden" onPress={(e) => e.stopPropagation()}>
                    <View className="px-4 py-3 border-b border-[#e5e7eb]">
                      <Text className="text-[15px] font-semibold text-[#111827]">{label}</Text>
                    </View>
                    {options.map((opt) => (
                      <Pressable
                        key={opt.value || '(empty)'}
                        onPress={() => {
                          onChange(opt.value);
                          setOpen(false);
                        }}
                        className="px-4 py-3 border-b border-[#f3f4f6]"
                        style={opt.value === value ? { backgroundColor: '#eff6ff' } : undefined}
                      >
                        <Text className="text-[14px] text-[#1f2937]">{opt.label}</Text>
                      </Pressable>
                    ))}
                  </Pressable>
                </Pressable>
              </Modal>
            </>
          );
        }}
      />
    </View>
  );
}
