import type { NavigatorPages } from '../../navigator/pages-config';
import { navigationRef } from '../../navigator/navigation-ref';
import { LogBox } from 'react-native';

LogBox.ignoreLogs([
    'Non-serializable values were found in the navigation state',
]);
export function GlobalNavigate(name: keyof NavigatorPages, params?: any) {
    if (navigationRef.isReady()) {
        // @ts-ignore
        navigationRef.navigate(name, params);
    }

}
/** Replaces the whole navigation stack with a single screen (no back to the previous screens). */
export function GlobalNavigateReset(name: keyof NavigatorPages, params?: any) {
    if (navigationRef.isReady()) {
        navigationRef.reset({ index: 0, routes: [{ name, params }] } as any);
    }
}
export function GetCurrentRoute() {
    if (navigationRef.isReady()) {
        return navigationRef.getCurrentRoute();
    }
}