import * as React from 'react';
import { ActivityIndicator, Linking, Platform, View } from 'react-native';
import {
  initConnection,
  endConnection,
  fetchProducts,
  getAvailablePurchases,
  requestPurchase,
  restorePurchases,
  finishTransaction,
  purchaseUpdatedListener,
  purchaseErrorListener,
  type Purchase,
} from 'react-native-iap';
import { Button } from '@/app.Commons/components/controls/button';
import { Text } from '@/app.Commons/components/controls/text';

/** Auto-renewable subscription product id from App Store Connect (Default Group). */
export const SUBSCRIPTION_SKU = 'BLTBASE';

const PRIVACY_URL = 'https://pubsafe.net/privacy';
// Apple's standard EULA; replace with your own Terms URL if you have one.
const TERMS_URL = 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/';

type Status = 'loading' | 'active' | 'inactive';

async function hasActiveSubscription(): Promise<boolean> {
  const purchases = await getAvailablePurchases({ onlyIncludeActiveItemsIOS: true });
  return purchases.some(p => p.productId === SUBSCRIPTION_SKU);
}

/**
 * iOS only: the app is usable only with an active App Store subscription, verified on the device
 * by StoreKit 2 (no server). Android and other platforms pass straight through.
 */
export function SubscriptionGate({ children }: { children: React.ReactNode }) {
  if (Platform.OS !== 'ios') return <>{children}</>;
  return <IosSubscriptionGate>{children}</IosSubscriptionGate>;
}

function IosSubscriptionGate({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = React.useState<Status>('loading');
  const [price, setPrice] = React.useState<string>('');
  const [title, setTitle] = React.useState<string>('Subscription');
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const refresh = React.useCallback(async () => {
    try {
      setStatus((await hasActiveSubscription()) ? 'active' : 'inactive');
    } catch (e) {
      console.warn('[Subscription] entitlement check failed', e);
      setStatus('inactive');
    }
  }, []);

  React.useEffect(() => {
    let cancelled = false;
    const updateSub = purchaseUpdatedListener(async (purchase: Purchase) => {
      if (purchase.productId !== SUBSCRIPTION_SKU) return;
      try {
        await finishTransaction({ purchase, isConsumable: false });
      } finally {
        if (!cancelled) {
          setBusy(false);
          void refresh();
        }
      }
    });
    const errorSub = purchaseErrorListener(err => {
      if (cancelled) return;
      setBusy(false);
      if (err.code !== 'user-cancelled') setError(err.message);
    });

    (async () => {
      try {
        await initConnection();
        await refresh();
        const products = await fetchProducts({ skus: [SUBSCRIPTION_SKU], type: 'subs' });
        const p = products?.[0];
        if (p && !cancelled) {
          setPrice(p.displayPrice);
          setTitle(p.title);
        }
      } catch (e) {
        console.warn('[Subscription] init failed', e);
        if (!cancelled) setStatus(s => (s === 'loading' ? 'inactive' : s));
      }
    })();

    return () => {
      cancelled = true;
      updateSub.remove();
      errorSub.remove();
      void endConnection();
    };
  }, [refresh]);

  const subscribe = async () => {
    setError(null);
    setBusy(true);
    try {
      await requestPurchase({ request: { apple: { sku: SUBSCRIPTION_SKU } }, type: 'subs' });
    } catch (e) {
      setBusy(false);
      setError(e instanceof Error ? e.message : 'Purchase failed');
    }
  };

  const restore = async () => {
    setError(null);
    setBusy(true);
    try {
      await restorePurchases();
      await refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Restore failed');
    } finally {
      setBusy(false);
    }
  };

  if (status === 'active') return <>{children}</>;

  if (status === 'loading') {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <View className="flex-1 items-center justify-center bg-background px-6">
      <Text className="mb-2 text-center text-2xl font-bold text-foreground">{title}</Text>
      <Text className="mb-6 text-center text-muted-foreground">
        A subscription is required to use this app.
      </Text>
      <Text className="mb-1 text-center text-lg font-semibold text-foreground">
        {price ? `${price} / month` : ''}
      </Text>
      <Text className="mb-6 text-center text-xs text-muted-foreground">
        Auto-renews monthly until cancelled. Payment is charged to your Apple ID. Manage or cancel
        anytime in Settings → Apple ID → Subscriptions, at least 24 hours before the renewal date.
      </Text>

      {error ? <Text className="mb-3 text-center text-destructive">{error}</Text> : null}

      <Button className="w-full" size="lg" disabled={busy || !price} onPress={subscribe}>
        <Text>{busy ? 'Please wait…' : 'Subscribe'}</Text>
      </Button>
      <Button className="mt-3 w-full" variant="outline" disabled={busy} onPress={restore}>
        <Text>Restore Purchases</Text>
      </Button>

      <View className="mt-6 flex-row gap-6">
        <Text className="text-xs text-primary underline" onPress={() => Linking.openURL(TERMS_URL)}>
          Terms of Use
        </Text>
        <Text className="text-xs text-primary underline" onPress={() => Linking.openURL(PRIVACY_URL)}>
          Privacy Policy
        </Text>
      </View>
    </View>
  );
}
