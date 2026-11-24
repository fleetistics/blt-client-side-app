import * as React from 'react';
import { useBltSession } from '@/design-analisis/dataLayer/hooks/bltSessionContext';
import { BLT_UPDATE_TYPE_COLORS } from '@/design-analisis/uiColorScheme/colors';
import type { UpdateFeedItemDto } from '@/design-analisis/dataLayer/model/updateFeedDto';

export function useUpdatesFeed() {
  const { state } = useBltSession();

  const unreadCount = React.useMemo(() => state.updates.filter((u) => u.isUnread).length, [state.updates]);
  const preview = React.useMemo(() => state.updates.slice(0, 2), [state.updates]);

  return { updates: state.updates, preview, unreadCount };
}

export function updateTypeVisual(type: UpdateFeedItemDto['type']) {
  return BLT_UPDATE_TYPE_COLORS[type] ?? BLT_UPDATE_TYPE_COLORS.info;
}

export function useViewingUpdate(): UpdateFeedItemDto | null {
  const { state } = useBltSession();
  return React.useMemo(
    () => state.updates.find((u) => u.id === state.viewingUpdateId) ?? null,
    [state.updates, state.viewingUpdateId]
  );
}
