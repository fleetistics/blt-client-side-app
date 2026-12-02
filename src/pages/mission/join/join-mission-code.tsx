import { useEffect, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, View } from 'react-native';
import { useKeyboardScrollPadding } from '@/app.Commons/helpers/use-keyboard-scroll-padding';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { Camera, CameraType } from 'react-native-camera-kit';
import { Alert, AlertDescription } from '@/app.Commons/components/controls/alert';
import { Button } from '@/app.Commons/components/controls/button';
import { Input } from '@/app.Commons/components/controls/input';
import { Label } from '@/app.Commons/components/controls/label';
import { SubmitButton } from '@/app.Commons/components/form/submit-button';
import { Text } from '@/app.Commons/components/controls/text';
import { GlobalToast } from '@/client-side.Commons/lib/global-toast';
import { useJoinMissionByKeyMutation } from '@/client-side.Commons/dataLayer/api/company/missionApi';
import { getErrorMessage } from '@/client-side.Commons/dataLayer/core/apiError';
import TeamUtils from '@/app.Commons/helpers/team-utils';
import { QrCode, X } from '@/components/ui/icons';
import { BlueGradientBackground } from '@/components/ui/blue-gradient-background';
import type { ScreenProps } from '@/navigator/pages-config';

type JoinMissionFormValues = {
  joinKey: string;
};

export function JoinMissionCodePage({ navigation, route }: ScreenProps<'JoinMissionCodePage'>) {
  const { t } = useTranslation();
  const keyboardPadding = useKeyboardScrollPadding();
  const insets = useSafeAreaInsets();
  const [joinMissionByKey] = useJoinMissionByKeyMutation();
  const [isPending, setIsPending] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const isSubmittingRef = useRef(false);

  const form = useForm<JoinMissionFormValues>({
    defaultValues: { joinKey: route.params?.joinKey ?? '' },
    mode: 'onChange',
  });

  const doJoinKeyCheck = async (joinKey: string) => {
    const parsedJoinKey = TeamUtils.ParseJoinCode(joinKey);
    if (!TeamUtils.IsValidJoinCode(parsedJoinKey)) {
      const errorMsg = t('Invalid join code format');
      GlobalToast.ShowError(errorMsg);
      form.setError('joinKey', { type: 'manual', message: errorMsg });
      return;
    }
    try {
      await joinMissionByKey({ JoinKey: parsedJoinKey }).unwrap();
      navigation.replace('MainMap');
    } catch (e) {
      const errorMsg = getErrorMessage(e, t('Could not join the mission'));
      GlobalToast.ShowError(errorMsg);
      form.setError('joinKey', { type: 'manual', message: errorMsg });
    }
  };

  // Runs once for the deep-link case (?joinKey=...); doJoinKeyCheck is intentionally excluded
  // since it closes over form/t and would otherwise re-run this on every render.
  useEffect(() => {
    if (route.params?.joinKey) {
      void doJoinKeyCheck(route.params.joinKey);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleJoin = async () => {
    if (isSubmittingRef.current) return;
    isSubmittingRef.current = true;
    setIsPending(true);
    try {
      const isValid = await form.trigger();
      if (isValid) await doJoinKeyCheck(form.getValues().joinKey);
    } finally {
      isSubmittingRef.current = false;
      setIsPending(false);
    }
  };

  const joinKeyError = form.formState.errors.joinKey?.message;

  return (
    <BlueGradientBackground>
      <KeyboardAvoidingView
        style={{ flex: 1, justifyContent: 'center', paddingHorizontal: 20, paddingTop: insets.top + 16, paddingBottom: insets.bottom + 16 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={0}
      >
        <View className="overflow-hidden rounded-[20px] bg-card shadow-lg" style={{ maxHeight: '100%' }}>
          <View className="items-center justify-center px-12 pb-1 pt-4">
            <Text className="text-center text-xl font-semibold text-card-foreground">{t('Join Team')}</Text>
            <Pressable
              className="absolute right-3 top-3 h-9 w-9 items-center justify-center"
              hitSlop={8}
              onPress={() => navigation.replace('FirstChoicePage')}
              disabled={isPending}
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
            {/*
            <Text className="text-sm text-muted-foreground">
              {t('Enter the join code shared with you, or scan the QR code.')}
            </Text>
            */}

            {isScanning ? (
              <Camera
                style={{ width: '100%', height: 260, borderRadius: 12 }}
                cameraType={CameraType.Back}
                scanBarcode
                onReadCode={async (e) => {
                  setIsScanning(false);
                  const code = e.nativeEvent.codeStringValue;
                  if (code) {
                    form.setValue('joinKey', code);
                    await doJoinKeyCheck(code);
                  }
                }}
                showFrame
              />
            ) : (
              <Pressable
                onPress={() => setIsScanning(true)}
                disabled={isPending}
                accessibilityRole="button"
                accessibilityLabel={t('Scan QR Code')}
                className="items-center justify-center gap-2 rounded-xl bg-slate-900"
                style={{ height: 260 }}
              >
                <QrCode className="text-white" size={56} />
                <Text className="text-sm text-slate-300">{t('Tap to scan the team QR code')}</Text>
              </Pressable>
            )}

            <Button variant="outline" className="mb-3" onPress={() => setIsScanning((v) => !v)} disabled={isPending}>
              <View className="flex-row items-center gap-2">
                <QrCode className="text-foreground" size={18} />
                <Text>{isScanning ? t('Stop Scanning') : t('Scan QR Code')}</Text>
              </View>
            </Button>

            <View className="flex-row items-center gap-3">
              <View className="h-px flex-1 bg-border" />
              <Text className="text-xs text-muted-foreground">{t('or enter the code')}</Text>
              <View className="h-px flex-1 bg-border" />
            </View>

            <View className="mb-6 gap-1.5">
              <Label nativeID="joinKey" className="native:text-sm font-bold">{t('Join Code')}</Label>
              <Controller
                control={form.control}
                name="joinKey"
                rules={{ required: true }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <Input
                    aria-labelledby="joinKey"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    autoCapitalize="characters"
                    autoCorrect={false}
                    placeholder={t('e.g. 38FRZVBX')}
                    editable={!isPending}
                    className="native:h-14 h-14 text-center text-2xl font-bold"
                    style={{ letterSpacing: 6 }}
                  />
                )}
              />
            </View>

            {joinKeyError && (
              <Alert variant="destructive">
                <AlertDescription>{joinKeyError}</AlertDescription>
              </Alert>
            )}

            <View className="flex-row gap-3">
              <Button variant="secondary" className="flex-1" onPress={() => navigation.replace('FirstChoicePage')} disabled={isPending}>
                <Text>{t('Back')}</Text>
              </Button>
              <SubmitButton className="flex-1" onPress={handleJoin} isSubmitting={isPending} disabled={isPending}>
                <Text>{isPending ? t('Joining...') : t('Join Team')}</Text>
              </SubmitButton>
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </BlueGradientBackground>
  );
}
