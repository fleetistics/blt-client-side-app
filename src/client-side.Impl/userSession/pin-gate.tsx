import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { Keyboard, Pressable, Text, useWindowDimensions, View } from 'react-native';
import { InitAppBackground } from '@/client-side.Impl/bootstrap/init-app-background';
import { InitWaiter } from '@/client-side.Impl/bootstrap/init-waiter';
import { launchSplashVariant } from '@/client-side.Impl/splash/splash-variant';
import { PIN_LENGTH, PinInput } from '@/components/ui/pin-input';
import { MobileSessionKeyStore } from './MobileSessionKeyStore';

// Lives for the app process only, so the PIN is asked on every cold start but not on a hot re-render.
let unlockedThisLaunch = false;

type Phase = 'loading' | 'locked' | 'unlocked';

/**
 * Asks for the app-open PIN (Settings > "Require PIN on Open") before its children render.
 * Put it outside UserSessionProvider: the session check does not start until the PIN is right.
 */
export function PinGate({ children, skip }: { children: ReactNode; skip?: boolean }) {
  const [phase, setPhase] = useState<Phase>(skip || unlockedThisLaunch ? 'unlocked' : 'loading');
  const [pin, setPin] = useState('');
  const [error, setError] = useState<string | undefined>();
  const [busy, setBusy] = useState(false);
  // A keychain read failure must not lock the user out forever: show it and let them retry.
  const [loadError, setLoadError] = useState(false);
  // Top edge of the keyboard (screen y), so the covert-mode card can sit right above it on any device.
  const { height: windowHeight } = useWindowDimensions();
  const [keyboardTop, setKeyboardTop] = useState<number | null>(null);
  const [cardHeight, setCardHeight] = useState(76);
  useEffect(() => {
    const show = Keyboard.addListener('keyboardDidShow', (e) => setKeyboardTop(e.endCoordinates.screenY));
    const hide = Keyboard.addListener('keyboardDidHide', () => setKeyboardTop(null));
    return () => { show.remove(); hide.remove(); };
  }, []);

  const load = useCallback(async () => {
    setLoadError(false);
    setPhase('loading');
    try {
      const hasPin = await MobileSessionKeyStore.GetInstance().HasPin();
      if (hasPin) setPhase('locked');
      else {
        unlockedThisLaunch = true;
        setPhase('unlocked');
      }
    } catch (e) {
      console.warn('[pin-gate] could not read the PIN', e);
      setLoadError(true);
      setPhase('locked');
    }
  }, []);

  useEffect(() => {
    if (phase === 'loading') void load();
    // Once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const submit = async (value: string) => {
    if (busy) return;
    if (value.length !== PIN_LENGTH) {
      setError(`Enter your ${PIN_LENGTH}-digit PIN`);
      return;
    }
    setBusy(true);
    try {
      const saved = await MobileSessionKeyStore.GetInstance().GetPin();
      if (saved === null || saved === value) {
        unlockedThisLaunch = true;
        setPhase('unlocked');
      } else {
        setError('Incorrect PIN');
        setPin('');
      }
    } catch (e) {
      console.warn('[pin-gate] could not verify the PIN', e);
      setError('Could not verify the PIN. Try again.');
      setPin('');
    } finally {
      setBusy(false);
    }
  };

  if (phase === 'unlocked') return <>{children}</>;
  if (phase === 'loading') return <InitWaiter loadingLabel="Starting..." />;

  if (loadError) {
    return (
      <InitAppBackground
        slot={
          <Pressable onPress={() => void load()} hitSlop={8}>
            <Text style={{ color: '#fff', fontSize: 13, fontWeight: 'bold', textDecorationLine: 'underline' }}>
              Could not read the PIN. Try again
            </Text>
          </Pressable>
        }
      />
    );
  }

  const onChange = (v: string) => {
    setPin(v);
    setError(undefined);
  };

  if (launchSplashVariant !== 'b') {
    // Standard splash (artwork untouched): the same card as the casino one (label above full-size boxes), placed in the
    // free band between the badge and the title. The system keyboard would cover that band, so while it is open the
    // whole screen is slid up by just enough to keep the card visible above it (the image itself is not changed).
    // Entering all digits unlocks.
    const cardTop = windowHeight * 0.62;
    const shift = keyboardTop == null ? 0 : Math.max(0, cardTop + cardHeight + 12 - keyboardTop);
    return (
      <View style={{ flex: 1, transform: [{ translateY: -shift }] }}>
        <InitAppBackground>
          <View
            onLayout={(e) => setCardHeight(e.nativeEvent.layout.height)}
            style={{
              position: 'absolute', left: 28, right: 28, top: cardTop, alignItems: 'center', gap: 5,
              paddingVertical: 5, borderRadius: 20, borderWidth: 2, borderColor: 'rgba(255,255,255,0.55)', backgroundColor: '#1B2F85',
            }}
          >
            <Text style={{ color: error ? '#fecaca' : '#fff', fontSize: 14, fontWeight: 'bold' }}>{error ?? 'Enter your PIN'}</Text>
            <PinInput testID="pin-gate-input" value={pin} autoFocus boxHeight={36} error={!!error} onChange={onChange} onComplete={(v) => void submit(v)} />
          </View>
        </InitAppBackground>
      </View>
    );
  }

  // Covert splash: a "VIP code" card in the casino screen's colors, right above the keyboard.
  const kbTop = keyboardTop ?? windowHeight * 0.64;
  return (
    <InitAppBackground>
      <View
        style={{
          position: 'absolute', left: 28, right: 28, alignItems: 'center', gap: 8,
          bottom: windowHeight - kbTop + 12,
          paddingVertical: 10, borderRadius: 20, borderWidth: 2, borderColor: '#F5B50F', backgroundColor: '#1b0d36',
        }}
      >
        <Text style={{ color: error ? '#fecaca' : '#F5B50F', fontSize: 13, fontWeight: 'bold', letterSpacing: 2 }}>
          {error ? (error === 'Incorrect PIN' ? 'INVALID CODE' : error.toUpperCase()) : 'ENTER VIP CODE'}
        </Text>
        <PinInput testID="pin-gate-input" value={pin} autoFocus accentColor="#F5B50F" onChange={onChange} onComplete={(v) => void submit(v)} />
      </View>
    </InitAppBackground>
  );
}
