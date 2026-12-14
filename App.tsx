/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { Platform, StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { Provider } from 'react-redux';
import { store } from './src/client-side.Commons/dataLayer/core/store';
import { UserSessionProvider } from '@/client-side.Commons/userSession/userSessionProvider';
import { MainRouter } from '@/navigator/main-router';
import { useColorScheme } from '@/uiColorScheme/useColorScheme';
import { useEffect } from 'react';
import { InitBackgroundHost } from '@/client-side.Impl/bootstrap/init-app-background';
import { hideSplashOnce } from '@/client-side.Impl/bootstrap/splash-control';
import { MediaUploadService } from '@/app.Commons/services/media-uploader/mediaUploadService';
import { initLogger } from '@/app.Commons/services/logging/logger';
import { initCrashReporting } from '@/app.Commons/services/crashReporting/crashReporting';
import { AppErrorBoundary } from '@/app.Commons/lib/app-error-boundary';
import { initI18n } from '@/client-side.Commons/i18n/i18n';
import { useTranslationUpdater } from '@/client-side.Commons/i18n/translationUpdater';
import { reactNativeI18nPlatform } from '@/app.Commons/i18n/platform';
import { LocationInitializer } from '@/app.Commons/services/location/location-initializer';
import { CheckActiveMission } from '@/client-side.Commons/bootstrap/check-active-mission';
import { UserSettingsProvider } from '@/client-side.Commons/bootstrap/user-settings-provider';
import { setE2EMode, isE2EMode } from '@/app.Commons/testSupport/e2e-mode';
import { E2EMockLocation } from '@/app.Commons/testSupport/e2e-mock-location';
import { getOutbox } from '@/client-side.Commons/dataLayer/outbox/outbox';
import { reactNativeOutboxPlatform } from '@/app.Commons/services/outbox/platform';
import { GlobalToast } from '@/client-side.Commons/lib/global-toast';
import { GlobalAlert } from '@/client-side.Commons/lib/global-alert';
import { GlobalToastImpl } from '@/app.Commons/lib/global-toast-impl';
import { GlobalAlertImpl } from '@/app.Commons/lib/global-alert-impl';
import { MobileClientSideInfoProvider } from '@/client-side.Impl/userSession/MobileClientSideInfoProvider';
import { MobileSessionKeyStore } from '@/client-side.Impl/userSession/MobileSessionKeyStore';
import { PinGate } from '@/client-side.Impl/userSession/pin-gate';
import { USER_SESSION_CONSTS } from '@/client-side.Impl/config/userSession-consts';
import { setRefreshFetchFn } from '@/client-side.Commons/dataLayer/core/apiSlice';
import { createTimerFreeFetch } from '@/client-side.Impl/network/timer-free-fetch';
import { InitAppBackground } from '@/client-side.Impl/bootstrap/init-app-background';
import { AppStateContext } from '@/client-side.Commons/services/missions/app-state-context';
import { SubscriptionGate } from '@/client-side.Impl/subscription/subscription-gate';
import { AppStateContextImpl } from '@/app.Commons/services/app-state-context-impl';


// Registered at module load (not in an effect) so child components can use them from their first mount.
GlobalToast.SetInstance(new GlobalToastImpl());
GlobalAlert.SetInstance(new GlobalAlertImpl());
var appStateContext = new AppStateContextImpl();
AppStateContext.SetInstance(appStateContext);

// The token refresh must complete while backgrounded (location uploads need it); RN's fetch can't (see timer-free-fetch.ts).
setRefreshFetchFn(createTimerFreeFetch(10000));

MobileClientSideInfoProvider.Register();
// Session key / rotation key in Keychain/Keystore; biometrics off until SetBiometricsEnabled(true).
MobileSessionKeyStore.Register(USER_SESSION_CONSTS.AUTO_LOGIN_MODE);

type AppProps = {
  // Only ever set by Detox's launchArgs, forwarded as initialProps via MainActivity.kt's
  // getLaunchOptions() override — absent (undefined) in every real launch.
  e2eMockMap?: string;
};

function App({ e2eMockMap }: AppProps) {
  setE2EMode(e2eMockMap === 'true');
  const { isDarkColorScheme } = useColorScheme();
  useEffect(() => {
    initLogger();
    void initCrashReporting();
    console.log('Start App');
    appStateContext.InitAppStateListener();
    MediaUploadService.Create();
    // Offline-first mutation queue: gives it its platform. What was queued before the app last
    // closed is loaded and sent once UserSessionProvider has a session (see
    // client-side.Commons/dataLayer/outbox).
    getOutbox(store).start(reactNativeOutboxPlatform);
    void initI18n(reactNativeI18nPlatform, { noTranslation: true });
    // Normally the splash is hidden once the JS background has drawn (InitBackgroundHost); this is only a fallback.
    const fallback = setTimeout(hideSplashOnce, 2500);
    return () => clearTimeout(fallback);
  }, []);

  // Background translation refresh — mount once at the app root, after the initI18n()
  // call above (declared first, so its effect registers the platform before this one runs).
  useTranslationUpdater();

  return (
    <AppErrorBoundary>
      <Provider store={store}>
        {isE2EMode() && <E2EMockLocation />}
        <SafeAreaProvider>
         <KeyboardProvider>
          <StatusBar barStyle={isDarkColorScheme ? 'light-content' : 'dark-content'} />
          {/* The PIN (if enabled in Settings) is asked before the session check starts. */}
          <InitBackgroundHost>
          <SubscriptionGate>
          <PinGate skip={isE2EMode()}>
          <UserSessionProvider mockSession={isE2EMode() ? { UserId: -1, SessionId: -1, PlatformId: 1 } : undefined}>
            <UserSettingsProvider skipBlocking={isE2EMode()}>
              <LocationInitializer>
                <CheckActiveMission>
                  <MainRouter />
                </CheckActiveMission>
              </LocationInitializer>
            </UserSettingsProvider>
          </UserSessionProvider>
          </PinGate>
          </SubscriptionGate>
          </InitBackgroundHost>
         </KeyboardProvider>
        </SafeAreaProvider>
      </Provider>
    </AppErrorBoundary>
  );
}

export default App;
