import * as React from 'react';
import { View } from 'react-native';
import { LinkingOptions, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { appPages, NavigatorPages, screensLinks } from './pages-config';
import { UserSessionContext } from '@/client-side.Commons/userSession/userSessionContext';
import { navigationRef } from './navigation-ref';
import { useColorScheme } from '@/uiColorScheme/useColorScheme';
import { NAV_THEME } from '@/uiColorScheme/constants';
import Toast from 'react-native-toast-message';

import { MissionContextService } from '@/client-side.Commons/services/missions/missionContextService';
import { GlobalToast } from '@/client-side.Commons/lib/global-toast';
import { GlobalNavigateReset } from '@/client-side.Impl/utils/global-navigate-app';
import { toastConfig } from '@/uiColorScheme/toast-config';

const linking: LinkingOptions<NavigatorPages> = {
    prefixes: ['blt://'],
    config: { screens: screensLinks },
};

const Stack = createNativeStackNavigator<NavigatorPages>();

export function MainRouter() {
    let pages = appPages;
    const previousRouteName = React.useRef<string | undefined>(undefined);
    const { colorScheme } = useColorScheme();
    // Evaluated once on start: a user with a company goes straight to the main page.
    const initialRouteName = React.useRef<keyof NavigatorPages>(
        UserSessionContext.CompanyId != undefined ? 'MainMap' : 'GetStartedPage'
    ).current;

    React.useEffect(() => {
        MissionContextService.SetOnMissionGone(() => {
            GlobalToast.ShowWarning('This mission is no longer available');
            GlobalNavigateReset('FirstChoicePage');
        });
        return () => MissionContextService.SetOnMissionGone(null);
    }, []);

    return (<>
        <NavigationContainer
            theme={NAV_THEME[colorScheme]}
            ref={navigationRef}
            linking={linking}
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
                <Stack.Navigator id="MainStack" initialRouteName={initialRouteName} screenOptions={{ animation: 'slide_from_right', headerShown: false, gestureEnabled: true }}  >
                    {
                        pages.map(item => {
                            return <Stack.Screen key={item.name!} name={item.name!} component={item.component!} options={item.options} initialParams={item.initialParams} />
                        })
                    }
                </Stack.Navigator>
            </View>
        </NavigationContainer>
        <Toast position='top' visibilityTime={2000} config={toastConfig} />
    </>);
}
