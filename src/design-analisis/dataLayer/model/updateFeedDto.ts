export type UpdateFeedType = 'info' | 'success' | 'warning' | 'emergency' | 'message' | 'user';

export type UpdateFeedItemDto = {
  id: string;
  type: UpdateFeedType;
  message: string;
  fullMessage?: string;
  time: string;
  author?: string;
  isUnread?: boolean;
  images?: string[];
};

export const BLT_SEED_UPDATES: UpdateFeedItemDto[] = [
  { id: 'u1', type: 'emergency', message: 'Suspect spotted near Grid F-4. All nearby units respond.', time: '2 min ago', author: 'Command Center' },
  { id: 'u2', type: 'success', message: 'Grid B-2 sweep complete. Moving to B-3.', time: '12 min ago', author: 'Team Alpha' },
  { id: 'u3', type: 'info', message: 'Weather update: Rain expected in 1 hour. Prepare accordingly.', time: '28 min ago', author: 'Command Center' },
  { id: 'u4', type: 'warning', message: 'Low visibility reported in northern sectors.', time: '45 min ago', author: 'Team Bravo' },
];
