import { useEffect, useState } from 'react';
import { Alert, Linking, Modal, Switch, TouchableOpacity, View } from 'react-native';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller';
import { Text } from '@/app.Commons/components/controls/text';
import { PanelPage } from '@/components/ui/panel-page';
import {
    CircleUser, FileText, Fingerprint, Globe, Landmark, Lock, MessageCircle, Plus, RefreshCw, ShieldCheck, Trash2, Users,
    type LucideIcon,
} from '@/components/ui/icons';
import { useColorScheme } from '@/uiColorScheme/useColorScheme';
import { NAV_THEME } from '@/uiColorScheme/constants';
import { useGetMyUser } from '@/client-side.Commons/dataLayer/api/user/myUserApi';
import { useCloseMissionMutation, useGetActiveMissionQuery, useLeaveMissionMutation } from '@/client-side.Commons/dataLayer/api/company/missionApi';
import { getErrorMessage } from '@/client-side.Commons/dataLayer/core/apiError';
import { ClientSideInfoProvider } from '@/client-side.Commons/userSession/ClientSideInfoProvider';
import { GlobalToast } from '@/client-side.Commons/lib/global-toast';
import { MobileSessionKeyStore } from '@/client-side.Impl/userSession/MobileSessionKeyStore';
import { GlobalNavigateReset } from '@/client-side.Impl/utils/global-navigate-app';
import type { ScreenProps } from '@/navigator/pages-config';
import { PIN_LENGTH, PinInput } from '@/components/ui/pin-input';
import { getSavedSplashVariant, setSplashVariant } from '@/client-side.Impl/splash/splash-variant';

type RowProps = {
    icon: LucideIcon;
    title: string;
    subtitle?: string;
    danger?: boolean;
    onPress?: () => void;
    toggle?: { value: boolean; onChange: (v: boolean) => void; disabled?: boolean };
};

function Row({ icon: Icon, title, subtitle, danger, onPress, toggle }: RowProps) {
    const { colorScheme } = useColorScheme();
    const colors = NAV_THEME[colorScheme].colors;
    const color = danger ? '#dc2626' : colors.text;
    return (
        <TouchableOpacity
            className="flex-row items-center gap-4 border-b border-border px-5 py-4"
            activeOpacity={toggle ? 1 : 0.7}
            onPress={toggle ? () => !toggle.disabled && toggle.onChange(!toggle.value) : onPress}
        >
            <Icon size={22} color={color} />
            <View className="flex-1">
                <Text className="font-medium" style={danger ? { color } : undefined}>{title}</Text>
                {!!subtitle && <Text className="text-sm text-muted-foreground">{subtitle}</Text>}
            </View>
            {/* The whole row is the touch target. If the Switch also handled taps, one tap on it would fire both its
                onValueChange and the row's onPress, toggling twice (off -> on again, nothing saved). */}
            {toggle && (
                <View pointerEvents="none">
                    <Switch value={toggle.value} disabled={toggle.disabled} />
                </View>
            )}
        </TouchableOpacity>
    );
}

const FEEDBACK_EMAIL = 'feedback@pubsafesos.net';

// 'set' = choose a new PIN (typed twice); 'disable' = type the current PIN to turn the lock off.
type PinDialog = { mode: 'set' | 'disable'; step: 'enter' | 'confirm'; first: string } | null;

export function SettingsPage({ navigation }: ScreenProps<'SettingsPage'>) {
    const { data: myUser } = useGetMyUser();
    const { data: activeFullMission } = useGetActiveMissionQuery();
    const [leaveMission] = useLeaveMissionMutation();
    const [closeMission] = useCloseMissionMutation();
    const [licensingOpen, setLicensingOpen] = useState(false);
    // null = the device has no (enrolled) biometrics: the switch is disabled.
    const biometryType = MobileSessionKeyStore.GetBiometryType();
    const [isBiometryEnabled, setIsBiometryEnabled] = useState(() => MobileSessionKeyStore.IsBiometryEnabled());
    const [isBiometryBusy, setIsBiometryBusy] = useState(false);
    const name = myUser?.DisplayName || [myUser?.FirstName, myUser?.LastName].filter(Boolean).join(' ') || myUser?.UserName;
    const appVersion = ClientSideInfoProvider.Info.AppVersion;
    const creatorUserId = activeFullMission?.Mission?.CreatorUserId;
    const isMissionCreator = creatorUserId != null && creatorUserId === myUser?.Id;

    const [isAltSplash, setIsAltSplash] = useState(() => getSavedSplashVariant() === 'b');
    // Covert mode needs the PIN lock (the casino screen hides the app, the PIN guards it): turning it on
    // without a PIN first asks the user to set one, and enables the mode once the PIN is saved.
    const [pendingCovert, setPendingCovert] = useState(false);
    const applyCovertMode = (enabled: boolean) => {
        setSplashVariant(enabled ? 'b' : 'a');
        setIsAltSplash(enabled);
    };
    const toggleCovertMode = (enabled: boolean) => {
        if (enabled && !isPinEnabled) {
            setPendingCovert(true);
            openPinDialog(true);
            return;
        }
        applyCovertMode(enabled);
    };

    const [isPinEnabled, setIsPinEnabled] = useState(false);
    const [pinDialog, setPinDialog] = useState<PinDialog>(null);
    const [pinValue, setPinValue] = useState('');
    const [pinError, setPinError] = useState<string | undefined>();
    const [isPinBusy, setIsPinBusy] = useState(false);

    useEffect(() => {
        MobileSessionKeyStore.GetInstance().HasPin().then(setIsPinEnabled).catch((e) => console.warn('[SettingsPage] HasPin failed', e));
    }, []);

    const openPinDialog = (enable: boolean) => {
        setPinValue('');
        setPinError(undefined);
        setPinDialog({ mode: enable ? 'set' : 'disable', step: 'enter', first: '' });
    };
    const closePinDialog = () => { setPinDialog(null); setPendingCovert(false); };

    const submitPin = async (value: string) => {
        if (!pinDialog || isPinBusy) return;
        if (value.length !== PIN_LENGTH) {
            setPinError(`Enter ${PIN_LENGTH} digits`);
            return;
        }
        setIsPinBusy(true);
        try {
            const store = MobileSessionKeyStore.GetInstance();
            if (pinDialog.mode === 'disable') {
                if ((await store.GetPin()) !== value) {
                    setPinError('Incorrect PIN');
                    setPinValue('');
                    return;
                }
                await store.SavePin(null);
                setIsPinEnabled(false);
                // Covert mode requires a PIN, so it goes off together with it.
                if (isAltSplash) applyCovertMode(false);
                closePinDialog();
            } else if (pinDialog.step === 'enter') {
                setPinDialog({ ...pinDialog, step: 'confirm', first: value });
                setPinValue('');
            } else if (value !== pinDialog.first) {
                setPinError('PINs do not match. Start again.');
                setPinDialog({ ...pinDialog, step: 'enter', first: '' });
                setPinValue('');
            } else {
                await store.SavePin(value);
                setIsPinEnabled(true);
                if (pendingCovert) applyCovertMode(true);
                closePinDialog();
            }
        } catch (e) {
            console.warn('[SettingsPage] PIN change failed', e);
            GlobalToast.ShowError('Could not change the PIN setting');
            setPinValue('');
        } finally {
            setIsPinBusy(false);
        }
    };

    // Only the final step of setting a PIN (the second entry) waits for an explicit OK; the first entry and
    // the "turn off" check submit as soon as all digits are typed.
    const isPinConfirmStep = pinDialog?.mode === 'set' && pinDialog.step === 'confirm';

    const pinDialogTitle = pinDialog?.mode === 'disable' ? 'Enter your PIN to turn it off'
        : pinDialog?.step === 'confirm' ? 'Confirm your PIN' : `Choose a ${PIN_LENGTH}-digit PIN`;

    const toggleBiometry = async (enabled: boolean) => {
        setIsBiometryBusy(true);
        try {
            await MobileSessionKeyStore.GetInstance().SetBiometricsEnabled(enabled);
        } catch (error) {
            GlobalToast.ShowError('Could not change the biometric setting');
            console.warn('[SettingsPage] SetBiometricsEnabled failed', error);
        } finally {
            // Show what was actually stored: the store falls back to non-biometric storage if the write fails.
            setIsBiometryEnabled(MobileSessionKeyStore.IsBiometryEnabled());
            setIsBiometryBusy(false);
        }
    };

    const confirmAndRun = (title: string, message: string, confirmText: string, action: () => Promise<unknown>) => {
        Alert.alert(title, message, [
            { text: 'No', style: 'cancel' },
            {
                text: confirmText, style: 'destructive',
                onPress: async () => {
                    try {
                        await action();
                        GlobalNavigateReset('FirstChoicePage');
                    } catch (e) {
                        GlobalToast.ShowError(`Error: ${getErrorMessage(e)}`);
                    }
                },
            },
        ]);
    };
    const onLeaveTeam = () => confirmAndRun('Leave Team', 'Are you sure you want to leave the team?', 'Leave', () => leaveMission().unwrap());
    const onCancelTeam = () => confirmAndRun('Cancel Team', 'This closes the team for all its members. Continue?', 'Cancel Team', () => closeMission().unwrap());

    const onSendFeedback = () => {
        const subject = 'BLT App Feedback';
        const body = `\n\n---\nUserId: ${myUser?.Id ?? ''}\nVersion: ${appVersion ?? ''}`;
        Linking.openURL(`mailto:${FEEDBACK_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`)
            .catch(() => Alert.alert('Error', 'Could not open email client.'));
    };

    return (
        <PanelPage title="Settings" onBack={() => navigation.goBack()} contentClassName="">
            <View className="flex-row items-center gap-3 border-b border-border bg-muted px-5 py-4">
                <CircleUser size={40} color="#64748b" />
                <View className="flex-1">
                    <Text className="text-lg font-bold" numberOfLines={1}>{name ?? ''}</Text>
                    <Text className="text-sm text-muted-foreground">Officer</Text>
                </View>
            </View>
            <Row icon={CircleUser} title="Edit Profile" onPress={() => navigation.navigate('EditUserProfile')} />
            <Row icon={Fingerprint} title="Unlock with Biometrics" subtitle="Use biometrics to unlock the app"
                toggle={{ value: isBiometryEnabled, onChange: toggleBiometry, disabled: biometryType == null || isBiometryBusy }} />
            <Row icon={Lock} title="Require PIN on Open" subtitle={`Ask for a ${PIN_LENGTH}-digit PIN each time the app opens`}
                toggle={{ value: isPinEnabled, onChange: openPinDialog, disabled: isPinBusy }} />
            <Row icon={Landmark} title="Covert Operations Mode" subtitle={'Opens as "BLT – Big Lucky Tables" casino screen (PIN required)'}
                toggle={{ value: isAltSplash, onChange: toggleCovertMode }} />
            <Row icon={Plus} title="Create Team" onPress={() => navigation.navigate('CreateMissionPage')} />
            <Row icon={RefreshCw} title="Switch Teams" onPress={() => navigation.navigate('JoinMissionCodePage')} />
            <Row icon={Users} title="Leave Team" onPress={onLeaveTeam} />
            {isMissionCreator && <Row icon={Trash2} title="Cancel Team" danger onPress={onCancelTeam} />}
            <Row icon={Globe} title="Get Free Team Manager Account"
                onPress={() => Linking.openURL('https://pubsafe.net/organization').catch(() => Alert.alert('Error', 'Could not open the browser.'))} />
            <Row icon={FileText} title="Licensing" onPress={() => setLicensingOpen(true)} />
            <Row icon={MessageCircle} title="Send Feedback" onPress={onSendFeedback} />
            {/* The number pad has no return key, so the dialog (with its OK button) must stay above the keyboard:
                KeyboardAvoidingView pads the bottom by the keyboard height and the centered dialog moves up.
                keyboard-controller tracks the keyboard inside Modal windows on Android too; statusBarTranslucent
                makes the modal window full-screen so its frame matches the keyboard coordinates. */}
            <Modal visible={pinDialog !== null} transparent animationType="fade" statusBarTranslucent onRequestClose={closePinDialog}>
                <KeyboardAvoidingView behavior="padding" className="flex-1 items-center justify-center bg-black/50 px-6">
                    <View className="w-full items-center gap-4 rounded-3xl bg-white px-6 py-7">
                        <Lock size={40} color="#1d4ed8" />
                        <Text className="text-center text-lg font-bold text-neutral-900">{pinDialogTitle}</Text>
                        <PinInput testID="pin-setup-input" variant="dark" autoFocus value={pinValue}
                            onChange={(v) => { setPinValue(v); setPinError(undefined); }}
                            onComplete={(v) => { if (!isPinConfirmStep) void submitPin(v); }} />
                        <Text className="h-4 text-xs text-red-600">{pinError ?? ''}</Text>
                        <View className="w-full flex-row gap-3">
                            <TouchableOpacity testID="pin-cancel" className="flex-1 items-center rounded-xl bg-neutral-200 py-3.5" activeOpacity={0.8} onPress={closePinDialog}>
                                <Text className="font-bold text-neutral-800">Cancel</Text>
                            </TouchableOpacity>
                            {isPinConfirmStep && (
                                <TouchableOpacity testID="pin-submit" disabled={isPinBusy || pinValue.length !== PIN_LENGTH}
                                    className={`flex-1 items-center rounded-xl bg-blue-700 py-3.5 ${pinValue.length !== PIN_LENGTH ? 'opacity-50' : ''}`}
                                    activeOpacity={0.8} onPress={() => void submitPin(pinValue)}>
                                    <Text className="font-bold text-white">OK</Text>
                                </TouchableOpacity>
                            )}
                        </View>
                    </View>
                </KeyboardAvoidingView>
            </Modal>
            <Modal visible={licensingOpen} transparent animationType="fade" onRequestClose={() => setLicensingOpen(false)}>
                <View className="flex-1 items-center justify-center bg-black/50 px-6">
                    <View className="w-full items-center gap-2 rounded-3xl bg-white px-6 py-7">
                        <ShieldCheck size={56} color="#1d4ed8" />
                        <Text className="mt-2 text-lg font-bold text-neutral-900">Licensing</Text>
                        <Text className="text-center text-sm text-neutral-800">Blue Locate Tactical — Law Enforcement Coordination</Text>
                        <Text className="text-sm text-neutral-800">Version {appVersion ?? '1.0.0'}</Text>
                        <Text className="text-xs text-neutral-500">© {new Date().getFullYear()} PubSafe, Inc. All rights reserved.</Text>
                        <TouchableOpacity testID="close-licensing" className="mt-4 w-full items-center rounded-xl bg-blue-700 py-3.5" activeOpacity={0.8} onPress={() => setLicensingOpen(false)}>
                            <Text className="font-bold text-white">Close</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </PanelPage>
    );
}
