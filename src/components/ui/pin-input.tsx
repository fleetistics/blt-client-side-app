import { useEffect, useRef, type ComponentRef } from 'react';
import { Pressable, TextInput, View } from 'react-native';

export const PIN_LENGTH = 4;

type PinInputProps = {
  value: string;
  onChange: (value: string) => void;
  /** Called once all PIN_LENGTH digits are typed. */
  onComplete?: (value: string) => void;
  autoFocus?: boolean;
  /** Light boxes for dark backgrounds (the splash screen); dark boxes for cards. */
  variant?: 'light' | 'dark';
  /** Border color of the box being filled (default orange). */
  accentColor?: string;
  /** Smaller boxes, for tight spots. */
  compact?: boolean;
  /** Box height in dp (width follows); overrides the default size. */
  boxHeight?: number;
  /** Draw the boxes in an error color. */
  error?: boolean;
  testID?: string;
};

/** PIN_LENGTH boxes that fill with dots as digits are typed; a hidden numeric TextInput takes the keys. */
export function PinInput({ value, onChange, onComplete, autoFocus, variant = 'light', accentColor = '#F97400', compact, boxHeight, error, testID }: PinInputProps) {
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const light = variant === 'light';

  useEffect(() => {
    if (!autoFocus) return;
    // A single early focus() is lost when the native splash window still owns window focus (cold start),
    // so the keyboard never opens: keep retrying until the input really has focus (max ~5 s).
    let tries = 0;
    const t = setInterval(() => {
      if (inputRef.current?.isFocused() || ++tries > 25) clearInterval(t);
      else inputRef.current?.focus();
    }, 200);
    return () => clearInterval(t);
  }, [autoFocus]);

  const handleChange = (text: string) => {
    const digits = text.replace(/\D/g, '').slice(0, PIN_LENGTH);
    onChange(digits);
    if (digits.length === PIN_LENGTH) onComplete?.(digits);
  };

  return (
    <Pressable onPress={() => inputRef.current?.focus()} style={{ alignItems: 'center' }}>
      <View style={{ flexDirection: 'row', gap: compact ? 10 : 12 }}>
        {Array.from({ length: PIN_LENGTH }, (_, i) => {
          const filled = i < value.length;
          const active = i === Math.min(value.length, PIN_LENGTH - 1);
          return (
            <View
              key={i}
              style={{
                width: boxHeight ? Math.round(boxHeight * 0.92) : compact ? 28 : 44,
                height: boxHeight ?? (compact ? 28 : 48),
                borderRadius: 10,
                borderWidth: 2,
                alignItems: 'center',
                justifyContent: 'center',
                borderColor: error ? '#f87171' : active ? accentColor : light ? 'rgba(255,255,255,0.6)' : '#cbd5e1',
                backgroundColor: light ? 'rgba(255,255,255,0.15)' : '#f8fafc',
              }}
            >
              {filled && (
                <View style={{ width: compact ? 12 : 14, height: compact ? 12 : 14, borderRadius: 7, backgroundColor: light ? '#fff' : '#0f172a' }} />
              )}
            </View>
          );
        })}
      </View>
      <TextInput
        ref={inputRef}
        testID={testID}
        value={value}
        onChangeText={handleChange}
        keyboardType="number-pad"
        maxLength={PIN_LENGTH}
        secureTextEntry
        caretHidden
        autoComplete="off"
        // Invisible but still focusable (display:none / 0 size would stop the keyboard from opening).
        style={{ position: 'absolute', opacity: 0, width: 1, height: 1 }}
      />
    </Pressable>
  );
}
