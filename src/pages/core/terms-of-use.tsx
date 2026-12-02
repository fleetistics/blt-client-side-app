import { BackHandler, DevSettings, Platform, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '@/app.Commons/components/controls/button';
import { Text } from '@/app.Commons/components/controls/text';
import { CircleCheck, X } from '@/components/ui/icons';
import type { NavigatorPages, ScreenProps } from '@/navigator/pages-config';

const SECTIONS: { title: string; paragraphs: string[]; warning?: { title: string; text: string } }[] = [
  {
    title: '1. Acceptance of Terms',
    paragraphs: [
      'You must be 18 years of age or older, or have parental or guardian consent, to use the Services. Continued use constitutes acceptance of the then-current version of these Terms. Updates will be posted at pubsafe.net and notified in-app.',
    ],
  },
  {
    title: '2. About Our Services',
    paragraphs: [
      'Services may include foot pursuit coordination, location sharing, public safety communication, and community coordination tools. Services are NOT affiliated with, endorsed by, or monitored by any government agency, emergency management authority, law enforcement agency, fire department, or rescue service. Always call 911 in a life-threatening emergency.',
    ],
  },
  {
    title: '3. Not a Lifesaving Tool',
    paragraphs: [
      'THE SERVICES ARE NOT DESIGNED OR INTENDED FOR LIFESAVING USE. WE DO NOT GUARANTEE THE SERVICES WILL FUNCTION IN AN EMERGENCY. LOCATION DATA MAY NOT BE ACCURATE OR AVAILABLE AT ALL TIMES. THE SERVICES ARE NOT MONITORED BY 911, EMERGENCY DISPATCH, OR ANY PUBLIC SAFETY AGENCY. THE SERVICES ARE PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND.',
    ],
  },
  {
    title: '4. Your Account',
    paragraphs: [
      'Provide accurate and current information. Keep credentials confidential. You are responsible for all activity under your account.',
    ],
  },
  {
    title: '5. Acceptable Use & Criminal Use Policy',
    paragraphs: [
      'Only use the Services for lawful purposes. Do not stalk, harass, or surveil others; impersonate law enforcement or emergency personnel; or use the Services to commit or facilitate any crime.',
    ],
    warning: {
      title: 'CRIMINAL USE WARNING',
      text: 'Any use of the Services in connection with criminal activity will result in all user data, location records, and communication logs being provided to law enforcement, with full cooperation and no prior notice to the user.',
    },
  },
  {
    title: '6. Location Data & Privacy',
    paragraphs: [
      'Location data is used only for Service functionality and is not sold to third parties. Data may be retained up to 30 days after a session ends. In a criminal investigation, location records will be provided to law enforcement. You may change location permissions in device Settings at any time.',
    ],
  },
  {
    title: '7. Team Expiration & Data Archival',
    paragraphs: [
      'Once a team code expires, all members are automatically removed from the team. The team, its communications, and all associated data are archived and no longer accessible through the application.',
    ],
  },
  {
    title: '8. Privacy Policy',
    paragraphs: [
      'Our full Privacy Policy is available at pubsafe.net/privacy and is incorporated into this agreement. Data is processed in the United States.',
    ],
  },
  {
    title: '9. Intellectual Property',
    paragraphs: [
      'All content, trademarks, and technology are owned by PubSafe, Inc. You receive a limited, non-exclusive, non-transferable license to use the Services.',
    ],
  },
  {
    title: '10. Termination',
    paragraphs: [
      'We may suspend or terminate accounts for violations at any time. You may delete your account via the Service or at pubsafe.net.',
    ],
  },
  {
    title: '11. Purchases, Subscriptions & Refunds',
    paragraphs: [
      'In-app purchases are processed through the Apple App Store or Google Play. Subscriptions auto-renew unless cancelled at least 24 hours before renewal. Refunds are handled by Apple or Google, not by us directly.',
    ],
  },
  {
    title: '12. Limitation of Liability',
    paragraphs: [
      'OUR TOTAL LIABILITY FOR ANY CLAIM SHALL NOT EXCEED THE AMOUNT YOU PAID US IN THE 3 MONTHS BEFORE THE CLAIM. IF YOU PAID NOTHING IN THAT PERIOD, OUR MAXIMUM LIABILITY IS $1.00. WE ARE NOT LIABLE FOR INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR FOR LOSS OF LIFE, BODILY INJURY, DATA LOSS, LOST PROFITS, OR LOSS OF GOODWILL.',
    ],
  },
  {
    title: '13. Disclaimer of Warranties',
    paragraphs: [
      'THE SERVICES ARE PROVIDED "AS IS" AND "AS AVAILABLE." WE DISCLAIM ALL WARRANTIES, INCLUDING MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND NON-INFRINGEMENT.',
    ],
  },
  {
    title: '14. 30-Day Dispute Filing Window',
    paragraphs: [
      'ALL CLAIMS MUST BE FILED WITHIN 30 DAYS of when you knew or should have known about the issue. Claims not filed within 30 days are permanently waived.',
    ],
  },
  {
    title: '15. Mandatory Arbitration',
    paragraphs: [
      'All disputes are resolved by binding individual arbitration in Hillsborough County, Florida, not a jury trial. No class actions are permitted. The Federal Arbitration Act governs; Florida law applies to the merits.',
    ],
  },
  {
    title: '16. Governing Law',
    paragraphs: [
      'These Terms are governed by the laws of the State of Florida. Exclusive venue for non-arbitration matters is Hillsborough County, Florida.',
    ],
  },
  {
    title: '17. Contact & Support',
    paragraphs: ['All issues, complaints, disputes, abuse reports, and legal notices must be submitted via pubsafe.net.'],
  },
  {
    title: '18. Apple & Google Platform Terms',
    paragraphs: [
      'Apple Inc. and Google LLC are third-party beneficiaries only to the extent required by their platform agreements.',
    ],
  },
  {
    title: '19. General Provisions',
    paragraphs: [
      'Severability: If any provision is unenforceable, the remaining provisions remain in effect. These Terms and the Privacy Policy form the complete agreement between you and PubSafe, Inc.',
    ],
  },
];

/**
 * Restarts the app. Reloading the JS bundle is only possible in dev builds; in a release build
 * there is no JS-level restart, so the app is closed (Android) and the user reopens it.
 */
function restartApp() {
  if (Platform.OS === 'web') (globalThis as any).location.reload();
  else if (__DEV__) DevSettings.reload();
  else if (Platform.OS === 'android') BackHandler.exitApp();
}

export function TermsOfUsePage({ navigation, route }: ScreenProps<'TermsOfUse'>) {
  const insets = useSafeAreaInsets();
  const nextPageName = route.params?.nextPageName;

  const agree = () => {
    if (nextPageName) navigation.navigate(nextPageName as keyof NavigatorPages as any);
  };

  return (
    <View className="flex-1 bg-background">
      <View className="items-center bg-primary pb-5" style={{ paddingTop: insets.top + 16 }}>
        <Text className="text-xl font-bold text-primary-foreground">Terms of Use</Text>
      </View>

      <ScrollView className="flex-1 bg-card" contentContainerClassName="px-5 py-4" persistentScrollbar>
        <Text className="text-sm font-bold underline text-card-foreground">PubSafe, Inc.</Text>
        <Text className="mt-1 text-sm font-bold text-card-foreground">Terms of Sale & Use</Text>
        <Text className="mt-1 text-sm italic text-muted-foreground">
          Applies to All PubSafe, Inc. Services, Applications, and Platforms
        </Text>
        <Text className="mt-1 text-xs font-semibold text-muted-foreground">Effective Date: June 11, 2026</Text>

        <Text className="mt-3 text-sm leading-5 text-muted-foreground">
          This agreement governs all Services offered by PubSafe, Inc., a Florida corporation
          ("Company," "we," "us," or "our"). "Services" means all mobile applications, websites, platforms, and software
          offered by PubSafe, Inc., including but not limited to Foot Pursuit, PubSafe Search Party, and any future
          products under the PubSafe, Inc. brand.
        </Text>
        <Text className="mt-3 text-sm leading-5 text-muted-foreground">
          By downloading, installing, or using any PubSafe Service, you agree to be bound by these Terms.
        </Text>

        {SECTIONS.map((s) => (
          <View key={s.title} className="mt-4">
            <Text className="text-sm font-bold text-card-foreground">{s.title}</Text>
            {s.paragraphs.map((p) => (
              <Text key={p} className="mt-1 text-sm leading-5 text-muted-foreground">
                {p}
              </Text>
            ))}
            {s.warning && (
              <View className="mt-2 rounded-md border border-destructive bg-destructive/10 p-3">
                <Text className="text-xs font-bold text-destructive">{s.warning.title}</Text>
                <Text className="mt-1 text-sm leading-5 text-muted-foreground">{s.warning.text}</Text>
              </View>
            )}
          </View>
        ))}

        <Text className="mt-5 text-xs text-muted-foreground">
          Last Updated: June 11, 2026 | Contact & Support: pubsafe.net
        </Text>
        <Text className="mt-1 text-xs font-bold text-card-foreground">
          PubSafe, Inc. — A Florida Corporation
        </Text>
        <Text className="mt-3 text-sm font-semibold leading-5 text-card-foreground">
          By clicking "I Agree," you acknowledge that you have read, understood, and agree to be bound by these Terms
          of Sale & Use.
        </Text>
      </ScrollView>

      <View className="flex-row gap-3 bg-background px-4 pt-4" style={{ paddingBottom: insets.bottom + 16 }}>
        <Button variant="secondary" className="h-12 flex-1 flex-row gap-2 rounded-xl" onPress={restartApp}>
          <X size={18} className="text-secondary-foreground" />
          <Text className="text-base font-bold">Close App</Text>
        </Button>
        <Button className="h-12 flex-1 flex-row gap-2 rounded-xl" onPress={agree}>
          <CircleCheck size={18} className="text-primary-foreground" />
          <Text className="text-base font-bold">I Agree</Text>
        </Button>
      </View>
    </View>
  );
}
