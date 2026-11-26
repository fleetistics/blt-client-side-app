import { Pressable, ScrollView, Text, View } from 'react-native';
import { InitAppBackground } from './init-app-background';


// Everything has to fit the fixed band between badge and title (see SLOT_HEIGHT in
// init-app-background.tsx), so the message scrolls inside a small window instead of growing.
export function InitError(props: {
  title?: string;
  errorMsg?: string;
  retryFunc?: () => void;
  onReportError?: () => void;
}) {
  return (
    <InitAppBackground
      slot={
        <View style={{ alignItems: 'center', gap: 6, width: '100%' }}>
          <View
            style={{
              width: '100%',
              borderWidth: 2,
              borderColor: '#ef4444',
              borderRadius: 8,
              backgroundColor: 'rgba(127, 29, 29, 0.75)',
              paddingHorizontal: 10,
              paddingVertical: 5,
              alignItems: 'center',
            }}
          >
            <Text style={{ fontSize: 13, fontWeight: 'bold', color: '#fecaca' }} numberOfLines={1}>
              {'⚠  '}
              {props.title ?? 'Operation failed'}
            </Text>
            {props.errorMsg && (
              <ScrollView style={{ maxHeight: 28, width: '100%' }} contentContainerStyle={{ alignItems: 'center' }} nestedScrollEnabled>
                <Text selectable style={{ fontSize: 11, lineHeight: 14, color: '#fff', textAlign: 'center' }}>
                  {props.errorMsg}
                </Text>
              </ScrollView>
            )}
            <View style={{ flexDirection: 'row', gap: 24, marginTop: 4 }}>
              {props.retryFunc && (
                <Pressable onPress={props.retryFunc} hitSlop={8}>
                  <Text style={{ fontSize: 13, fontWeight: 'bold', color: '#fff', textDecorationLine: 'underline' }}>
                    Try again
                  </Text>
                </Pressable>
              )}
              {props.onReportError && (
                <Pressable onPress={props.onReportError} hitSlop={8}>
                  <Text style={{ fontSize: 13, fontWeight: 'bold', color: '#fff', textDecorationLine: 'underline' }}>
                    Report error
                  </Text>
                </Pressable>
              )}
            </View>
          </View>
        </View>
      }
    />
  );
}
