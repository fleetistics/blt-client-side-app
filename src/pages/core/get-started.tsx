import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '@/app.Commons/components/controls/button';
import { Text } from '@/app.Commons/components/controls/text';
import { BlueGradientBackground } from '@/components/ui/blue-gradient-background';
import { PoliceBadge } from '@/components/ui/police-badge';
import type { ScreenProps } from '@/navigator/pages-config';

const PARAGRAPHS = [
  'Blue Locate Tactical™ is built for officers in the real world — patrol, SWAT, undercover, pursuit, or surveillance teams. It delivers real-time team awareness with live member locations, instant messaging, and rapid coordination as situations evolve.',
  'Create a team for any operation and set its duration. When the timer expires, all data is permanently deleted from every device and our servers. Nothing is stored, archived, or shared. Officers can go invisible at any moment, removing themselves from the map instantly.',
  'The platform operates as a secure, closed-loop system monitored only by the active team. No outside access. No lingering data. Just clarity, safety, and synchronized situational awareness when stakes are high and confusion is costly.',
];

export function GetStartedPage({ navigation }: ScreenProps<'GetStartedPage'>) {
  const insets = useSafeAreaInsets();

  return (
    <BlueGradientBackground>
      <ScrollView
        contentContainerClassName="grow justify-center px-5"
        contentContainerStyle={{ paddingTop: insets.top + 16, paddingBottom: insets.bottom + 16 }}
      >
        <View className="items-center rounded-[20px] bg-card px-6 pb-6 pt-7 shadow-lg">
          <PoliceBadge size={96} />
          <Text className="mt-3 text-center text-3xl font-bold text-card-foreground">Blue Locate Tactical</Text>
          <Text className="mb-3 mt-4 text-center text-base font-bold text-card-foreground">
            Know where your team is—every step of the pursuit.
          </Text>
          {PARAGRAPHS.map((p) => (
            <Text key={p} className="mb-3 self-stretch text-sm leading-5 text-muted-foreground">
              {p}
            </Text>
          ))}
          <Button className="mt-2 h-12 w-full rounded-xl" onPress={() => {
            console.log('[GetStarted] Get Started pressed -> FirstChoicePage');
            navigation.navigate('FirstChoicePage');
          }}>
            <Text className="text-base font-bold">Get Started</Text>
          </Button>
        </View>
      </ScrollView>
    </BlueGradientBackground>
  );
}
