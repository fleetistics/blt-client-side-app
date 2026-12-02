import { useState } from 'react';
import { Alert, Linking, Modal, ScrollView, Switch, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from '@/app.Commons/components/controls/text';
import { BlueGradientBackground } from '@/components/ui/blue-gradient-background';
import {
    CircleUser, FileText, Fingerprint, Globe, MessageCircle, Plus, RefreshCw, ShieldCheck, Trash2, Users, X,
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
            {toggle && <Switch value={toggle.value} disabled={toggle.disabled} onValueChange={toggle.onChange} />}
        </TouchableOpacity>
    );
}

const FEEDBACK_EMAIL = 'feedback@pubsafesos.net';

export function SettingsPage({ navigation }: ScreenProps<'SettingsPage'>) {
    const insets = useSafeAreaInsets();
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
        <BlueGradientBackground>
        <View style={{ flex: 1, justifyContent: 'center', paddingHorizontal: 20, paddingTop: insets.top + 16, paddingBottom: insets.bottom + 16 }}>
            <View className="overflow-hidden rounded-[20px] bg-card shadow-lg" style={{ maxHeight: '100%' }}>
            <View className="items-center justify-center px-12 pb-1 pt-4">
                <Text className="text-center text-xl font-semibold text-card-foreground">Settings</Text>
                <TouchableOpacity testID="close-settings" className="absolute right-3 top-3 h-9 w-9 items-center justify-center" hitSlop={8} activeOpacity={0.7} onPress={() => navigation.goBack()}>
                    <X size={22} className="text-muted-foreground" />
                </TouchableOpacity>
            </View>
            <ScrollView>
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
                <Row icon={Plus} title="Create Team" onPress={() => navigation.navigate('CreateMissionPage')} />
                <Row icon={RefreshCw} title="Switch Teams" onPress={() => navigation.navigate('JoinMissionCodePage')} />
                <Row icon={Users} title="Leave Team" onPress={onLeaveTeam} />
                {isMissionCreator && <Row icon={Trash2} title="Cancel Team" danger onPress={onCancelTeam} />}
                <Row icon={Globe} title="Get Free Team Manager Account"
                    onPress={() => Linking.openURL('https://pubsafe.net/organization').catch(() => Alert.alert('Error', 'Could not open the browser.'))} />
                <Row icon={FileText} title="Licensing" onPress={() => setLicensingOpen(true)} />
                <Row icon={MessageCircle} title="Send Feedback" onPress={onSendFeedback} />
            </ScrollView>
            </View>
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
        </View>
        </BlueGradientBackground>
    );
}
