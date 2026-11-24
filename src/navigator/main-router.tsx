import * as React from 'react';
import { View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { appPages, NavigatorPages } from './pages-config';
import { navigationRef } from './navigation-ref';
import { useColorScheme } from '@/uiColorScheme/useColorScheme';
import { NAV_THEME } from '@/uiColorScheme/constants';
import Toast from 'react-native-toast-message';

import { toastConfig } from '@/uiColorScheme/toast-config';
import { BltSessionProvider } from '@/design-analisis/dataLayer/hooks/bltSessionContext';

const Stack = createNativeStackNavigator<NavigatorPages>();

export function MainRouter() {
    let pages = appPages;
    const previousRouteName = React.useRef<string | undefined>(undefined);
    const { colorScheme } = useColorScheme();

    return (<BltSessionProvider><>
        <NavigationContainer
            theme={NAV_THEME[colorScheme]}
            ref={navigationRef}
            onReady={() => {
                // App entry point: Blue Locate Tactical's own splash/onboarding flow
                // (design-analisis/pages/onboarding) rather than the scaffold RootPage.
                navigationRef.current?.navigate('BltSplashPage');
            }}
            onStateChange={(state) => {
                let currentRouteName = state?.routes[state.index]?.name;
                if (currentRouteName != null && currentRouteName !== previousRouteName.current) {
                    let logMsg = `Navigated: ${previousRouteName.current ?? '(none)'} -> ${currentRouteName}`;
                    console.log(logMsg);
                    previousRouteName.current = currentRouteName;
                }
            }}
        >
            <View style={{ flex: 1 }}>
                <Stack.Navigator id="MainStack" screenOptions={{ animation: 'slide_from_right', headerShown: false, gestureEnabled: true }}  >
                    {
                        pages.map(item => {
                            return <Stack.Screen key={item.name!} name={item.name!} component={item.component!} options={item.options} initialParams={item.initialParams} />
                        })
                    }
                </Stack.Navigator>
            </View>
        </NavigationContainer>
        <Toast position='top' visibilityTime={2000} config={toastConfig} />
    </></BltSessionProvider>);
}
