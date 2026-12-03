import { NativeModules, Platform, Settings } from 'react-native';

/**
 * Splash artwork choice: 'a' = default (radar + badge), 'b' = alternate full-screen image.
 *
 * The native splash is drawn before JS starts, so the choice is stored where native code can read
 * it: Android SharedPreferences (SplashVariantModule.kt) / iOS UserDefaults (RN `Settings`, read in
 * AppDelegate.swift). Saving applies on the NEXT launch; this launch keeps showing `launchSplashVariant`
 * so the native splash and the JS splash (InitAppBackground) always match.
 */
export type SplashVariant = 'a' | 'b';

const IOS_KEY = 'splashVariant';

const normalize = (v: unknown): SplashVariant => (v === 'b' ? 'b' : 'a');

function readSaved(): SplashVariant {
  try {
    if (Platform.OS === 'ios') return normalize(Settings.get(IOS_KEY));
    return normalize(NativeModules.SplashVariant?.launchVariant);
  } catch (e) {
    console.warn('[splash-variant] read failed', e);
    return 'a';
  }
}

/** The variant the native splash used for this app launch (fixed for the process lifetime). */
export const launchSplashVariant: SplashVariant = readSaved();

let saved: SplashVariant = launchSplashVariant;

/** The variant that will be used on the next launch. */
export const getSavedSplashVariant = (): SplashVariant => saved;

export function setSplashVariant(variant: SplashVariant) {
  saved = variant;
  if (Platform.OS === 'ios') Settings.set({ [IOS_KEY]: variant });
  else NativeModules.SplashVariant?.setVariant(variant);
}
