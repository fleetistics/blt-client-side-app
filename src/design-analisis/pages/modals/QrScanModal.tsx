// showQR
import * as React from 'react';
import { Pressable, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Camera, CameraType } from 'react-native-camera-kit';
import { QrCode } from 'lucide-react-native';
import { Text } from '@/app.Commons/controls/text';
import { useBltSession } from '@/design-analisis/dataLayer/hooks/bltSessionContext';
import { BLT_STYLES } from '@/design-analisis/uiColorScheme/styles';
import type { NavigatorPages } from '@/navigator/pages-config';

// Real camera scanning (react-native-camera-kit, already used the same way by
// pages/team/join-team.tsx), replacing the source design's "Simulate Scan" stub.
export function QrScanModal() {
  const navigation = useNavigation<NativeStackNavigationProp<NavigatorPages>>();
  const { actions } = useBltSession();
  const [scanned, setScanned] = React.useState(false);

  return (
    <View className={BLT_STYLES.modalOverlay}>
      <View className={BLT_STYLES.modalCard}>
        <Text className="text-base font-semibold text-[#111827] mb-3.5">Scan QR Code</Text>

        <View className="aspect-square bg-[#e5e7eb] rounded-[10px] items-center justify-center mb-3.5 overflow-hidden">
          {!scanned ? (
            <Camera
              style={{ width: '100%', height: '100%' }}
              cameraType={CameraType.Back}
              scanBarcode
              showFrame
              onReadCode={(e) => {
                if (scanned) return;
                const code = e.nativeEvent.codeStringValue;
                if (code) {
                  setScanned(true);
                  actions.setScannedCode(code.trim().toUpperCase());
                  navigation.goBack();
                }
              }}
            />
          ) : (
            <View className="items-center">
              <QrCode size={56} color="#9ca3af" />
              <Text className="text-[12.5px] text-[#4b5563] mt-2.5">Code captured</Text>
            </View>
          )}
        </View>

        <Pressable onPress={() => navigation.goBack()} className="w-full bg-[#e5e7eb] rounded-[10px] py-3 items-center">
          <Text className="text-[#1f2937] text-sm font-semibold">Cancel</Text>
        </Pressable>
      </View>
    </View>
  );
}
