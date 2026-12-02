import type { ReactNode, Ref } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  View,
  type ScrollViewInstance,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { Text } from '@/app.Commons/components/controls/text';
import { useKeyboardScrollPadding } from '@/app.Commons/helpers/use-keyboard-scroll-padding';
import { BlueGradientBackground } from '@/components/ui/blue-gradient-background';
import { X } from '@/components/ui/icons';

/** Extra space kept between the form and the opened keyboard (iOS). */
const KEYBOARD_EXTRA_MARGIN = 40;

type PanelPageProps = {
  title: string;
  /** Called by the cross button in the header. */
  onBack: () => void;
  /** Disables the cross button (e.g. while submitting). */
  disabled?: boolean;
  /** Classes for the scrollable content container. */
  contentClassName?: string;
  /** Fixed content rendered below the scrollable form, inside the panel (e.g. action buttons). */
  footer?: ReactNode;
  /** Ref to the inner ScrollView, e.g. to scroll to an input on focus. */
  scrollRef?: Ref<ScrollViewInstance>;
  children: ReactNode;
};

/**
 * Full-height white panel on the blue gradient with a title, a cross (back) button and a
 * keyboard-aware scrollable body. The panel itself stays put; only the body shrinks/scrolls.
 */
export function PanelPage({
  title,
  onBack,
  disabled,
  contentClassName = 'gap-2.5 p-4',
  footer,
  scrollRef,
  children,
}: PanelPageProps) {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const keyboardPadding = useKeyboardScrollPadding();

  return (
    <BlueGradientBackground>
      <View
        style={{
          flex: 1,
          paddingHorizontal: 20,
          paddingTop: insets.top + 16,
          paddingBottom: insets.bottom + 16,
        }}
      >
        <View className="flex-1 overflow-hidden rounded-[20px] bg-card shadow-lg">
          <View className="items-center justify-center px-12 pb-1 pt-4">
            <Text className="text-center text-xl font-semibold text-card-foreground">
              {title}
            </Text>
            <Pressable
              className="absolute right-3 top-3 h-9 w-9 items-center justify-center"
              hitSlop={8}
              onPress={onBack}
              disabled={disabled}
              accessibilityRole="button"
              accessibilityLabel={t('Close')}
            >
              <X size={22} className="text-muted-foreground" />
            </Pressable>
          </View>
          {/* KeyboardAvoidingView measures its frame relative to the panel, so the offset is the panel's distance from the screen top. */}
          <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={
              Platform.OS === 'ios'
                ? insets.top + 16 + KEYBOARD_EXTRA_MARGIN
                : 0
            }
          >
            <ScrollView
              ref={scrollRef}
              contentContainerClassName={contentClassName}
              contentContainerStyle={{
                flexGrow: 1,
                paddingBottom: keyboardPadding,
              }}
              keyboardShouldPersistTaps="handled"
            >
              {children}
            </ScrollView>
            {footer}
          </KeyboardAvoidingView>
        </View>
      </View>
    </BlueGradientBackground>
  );
}
