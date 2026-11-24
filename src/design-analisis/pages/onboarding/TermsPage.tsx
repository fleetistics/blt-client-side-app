// terms
import * as React from 'react';
import { Alert, Linking, Pressable, ScrollView, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CircleCheck, X } from 'lucide-react-native';
import { Text } from '@/app.Commons/controls/text';
import { useBltSession } from '@/design-analisis/dataLayer/hooks/bltSessionContext';
import type { NavigatorPages } from '@/navigator/pages-config';

const SECTIONS: [string, string][] = [
  ['1. Acceptance of Terms', 'You must be 18 years of age or older, or have parental or guardian consent, to use the Services. Continued use constitutes acceptance of the then-current version of these Terms. Updates will be posted at pubsafe.net and notified in-app.'],
  ['2. About Our Services', 'Services may include: foot pursuit coordination, location sharing, public safety communication, and community coordination tools. Services are NOT affiliated with, endorsed by, or monitored by any government agency, emergency management authority, law enforcement, fire department, or rescue service. Always call 911 in a life-threatening emergency.'],
  ['3. Not a Lifesaving Tool', 'THE SERVICES ARE NOT DESIGNED OR INTENDED FOR LIFESAVING USE. WE DO NOT GUARANTEE THE SERVICES WILL FUNCTION IN AN EMERGENCY. LOCATION DATA MAY NOT BE ACCURATE OR AVAILABLE AT ALL TIMES. THE SERVICES ARE NOT MONITORED BY 911, EMERGENCY DISPATCH, OR ANY PUBLIC SAFETY AGENCY. THE SERVICES ARE PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND.'],
  ['4. Your Account', 'Provide accurate and current information. Keep credentials confidential. You are responsible for all activity under your account.'],
  ['5. Acceptable Use & Criminal Use Policy', 'Only use the Services for lawful purposes. Do not stalk, harass, or surveil others; impersonate law enforcement or emergency personnel; or use the Services to commit or facilitate any crime.'],
  ['6. Location Data & Privacy', 'Location data is used only for Service functionality and is not sold to third parties. Data may be retained up to 30 days after a session ends. In a criminal investigation, location records will be provided to law enforcement. You may change location permissions in device Settings at any time.'],
  ['7. Team Expiration & Data Archival', 'Once a team code expires, all members are automatically removed from the team. The team, its communications, and all associated data are archived and no longer accessible through the application.'],
  ['8. Privacy Policy', 'Our full Privacy Policy is at pubsafe.net/privacy and is incorporated into this agreement. Data is processed in the United States.'],
  ['9. Intellectual Property', 'All content, trademarks, and technology are owned by PubSafe, LLC. You receive a limited, non-exclusive, non-transferable license to use the Services.'],
  ['10. Termination', 'We may suspend or terminate accounts for violations at any time. You may delete your account via the Service or at pubsafe.net.'],
  ['11. Purchases, Subscriptions & Refunds', 'In-app purchases are processed through the Apple App Store or Google Play. Subscriptions auto-renew unless cancelled at least 24 hours before renewal. Refunds are handled by Apple or Google, not by us directly.'],
  ['12. Limitation of Liability', 'OUR TOTAL LIABILITY FOR ANY CLAIM SHALL NOT EXCEED THE AMOUNT YOU PAID US IN THE 3 MONTHS BEFORE THE CLAIM. IF YOU PAID NOTHING IN THAT PERIOD, OUR MAXIMUM LIABILITY IS $1.00. WE ARE NOT LIABLE FOR INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR FOR LOSS OF LIFE, BODILY INJURY, DATA LOSS, LOST PROFITS, OR LOSS OF GOODWILL.'],
  ['13. Disclaimer of Warranties', 'THE SERVICES ARE PROVIDED "AS IS" AND "AS AVAILABLE." WE DISCLAIM ALL WARRANTIES INCLUDING MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND NON-INFRINGEMENT.'],
  ['14. 30-Day Dispute Filing Window', 'ALL CLAIMS MUST BE FILED WITHIN 30 DAYS of when you knew or should have known about the issue. Claims not filed within 30 days are permanently waived.'],
  ['15. Mandatory Arbitration', 'All disputes are resolved by binding individual arbitration in Hillsborough County, Florida — not a jury trial. No class actions are permitted. The Federal Arbitration Act governs; Florida law applies to the merits.'],
  ['16. Governing Law', 'Governed by the laws of the State of Florida. Exclusive venue for non-arbitration matters is Hillsborough County, Florida.'],
  ['17. Contact & Support', 'All issues, complaints, disputes, abuse reports, and legal notices must be submitted via pubsafe.net.'],
  ['18. Apple & Google Platform Terms', 'Apple Inc. and Google LLC are third-party beneficiaries only to the extent required by their platform agreements.'],
  ['19. General Provisions', 'Severability: if any provision is unenforceable, the rest remain in effect. These Terms and the Privacy Policy form the complete agreement between you and PubSafe, LLC.'],
];

export function TermsPage() {
  const navigation = useNavigation<NativeStackNavigationProp<NavigatorPages>>();
  const { state } = useBltSession();

  const decline = () => {
    Alert.alert('Close App', 'Are you sure you want to close the app? You must agree to the Terms of Use to continue.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Close App', style: 'destructive', onPress: () => navigation.navigate('BltChoosePage') },
    ]);
  };

  const accept = () => {
    navigation.navigate(state.pendingMode === 'join' ? 'BltJoinTeamInfoPage' : 'BltCreateTeamInfoPage');
  };

  return (
    <View className="flex-1 bg-white">
      <View className="bg-[#2563eb] pt-[70px] px-4 pb-3.5">
        <Text className="text-[19px] font-bold text-white text-center">Terms of Use</Text>
      </View>

      <ScrollView className="flex-1" contentContainerClassName="px-4.5 py-5">
        <Pressable onPress={() => Linking.openURL('https://pubsafe.net')}>
          <Text className="font-bold text-[#111827] underline">PubSafe, LLC</Text>
        </Pressable>
        <Text className="font-semibold text-[#111827] mt-0.5">Terms of Sale &amp; Use</Text>
        <Text className="italic text-[#6b7280] text-xs mt-0.5">Applies to All PubSafe, LLC Services, Applications, and Platforms</Text>
        <Text className="text-[11px] text-[#9ca3af] mt-1 mb-3">Effective Date: June 11, 2026</Text>

        <Text className="text-[12.5px] leading-[1.55] text-[#374151] mb-2.5">
          This agreement governs all Services offered by PubSafe, LLC — a Florida limited liability company ("Company,"
          "we," "us," "our"). "Services" means all mobile applications, websites, platforms, and software offered by
          PubSafe, LLC, including but not limited to Foot Pursuit, PubSafe Search Party, and any future products under
          the PubSafe, LLC brand.
        </Text>
        <Text className="text-[12.5px] leading-[1.55] text-[#374151] mb-3.5">
          By downloading, installing, or using any PubSafe Service, you agree to be bound by these Terms.
        </Text>

        {SECTIONS.map(([heading, body]) => (
          <View key={heading}>
            <Text className="text-[13px] font-semibold text-[#111827] mt-3.5 mb-1">{heading}</Text>
            <Text className="text-[12.5px] leading-[1.55] text-[#374151] mb-1.5">{body}</Text>
          </View>
        ))}

        <View className="border-t border-[#e5e7eb] pt-3 mt-4">
          <Text className="text-[11px] text-[#9ca3af] mb-0.5">Last Updated: June 11, 2026 · Contact &amp; Support: pubsafe.net</Text>
          <Text className="text-[11px] font-medium text-[#9ca3af] mb-1.5">PubSafe, LLC — A Florida Limited Liability Company</Text>
          <Text className="text-[11px] italic text-[#9ca3af]">
            By clicking "I Agree," you acknowledge that you have read, understood, and agree to be bound by these Terms
            of Sale &amp; Use.
          </Text>
        </View>
      </ScrollView>

      <View className="border-t border-[#e5e7eb] bg-[#f9fafb] px-4 pt-3.5 pb-9 flex-row gap-3">
        <Pressable onPress={decline} className="flex-1 flex-row items-center justify-center gap-2 bg-[#e5e7eb] rounded-[10px] py-3.5">
          <X size={16} color="#1f2937" />
          <Text className="text-[#1f2937] text-sm font-semibold">Close App</Text>
        </Pressable>
        <Pressable onPress={accept} className="flex-1 flex-row items-center justify-center gap-2 bg-[#2563eb] rounded-[10px] py-3.5">
          <CircleCheck size={16} color="#ffffff" />
          <Text className="text-white text-sm font-semibold">I Agree</Text>
        </Pressable>
      </View>
    </View>
  );
}
