import * as React from 'react';
import type { MemberStatusId } from '@/design-analisis/uiColorScheme/colors';
import type { UnitIconId } from '@/design-analisis/dataLayer/model/teamMemberDto';
import { DEFAULT_PROFILE_PHOTO } from '@/design-analisis/dataLayer/model/teamMemberDto';
import { EMPTY_TEAM_BRIEF, type TeamBriefDto } from '@/design-analisis/dataLayer/model/teamBriefDto';
import { BLT_SEED_UPDATES, type UpdateFeedItemDto } from '@/design-analisis/dataLayer/model/updateFeedDto';
import { DEFAULT_ONBOARD_INFO, type OnboardInfoFormValues } from '@/design-analisis/dataLayer/model/bltFormValues';

// Shared runtime state for the whole Blue Locate Tactical flow, standing in for the
// backend "team session" endpoints app.Commons/dataLayer doesn't have yet (no team,
// roster, brief, or messaging API exists in app.DataLayer/apiSchema.d.ts). Every BLT
// page/modal is its own stack route (see navigator/pages-config.ts), so this Context
// is what lets them share one team session the way the source design's single class
// component did with this.state/this.setState. Mounted once in navigator/main-router.tsx.
//
// This mirrors the source design's App.jsx state machine, minus the `screen` /
// `activeView` / `showXxx` flags — those became navigation (route names + modal
// presentation) instead of booleans, per the page-per-screen-or-modal requirement.

export function genJoinCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 8; i++) code += chars.charAt(Math.floor(Math.random() * chars.length));
  return code;
}

export type ActiveTeam = {
  partyCode: string;
  teamName: string;
  incidentName: string;
};

export type JoinTeamOptions = {
  code: string;
  teamName?: string;
  incidentName?: string;
  brief?: TeamBriefDto | null;
};

export type BltMainTab = 'map' | 'home' | 'team' | 'updates';

type BltSessionState = {
  onboardDraft: OnboardInfoFormValues;
  pendingMode: 'create' | 'join' | null;
  generatedCode: string;
  codeExpiration: string;
  requirePhotoIdForTeam: boolean;
  scannedCode: string | null;

  team: ActiveTeam | null;
  brief: TeamBriefDto | null;
  activeTab: BltMainTab;

  userName: string;
  userPhone: string;
  userStatus: MemberStatusId;
  checkedIn: boolean;
  checkedOut: boolean;
  myUnitIcon: UnitIconId;
  profilePhoto: string;
  epAutoFill: boolean;

  showLabels: boolean;
  invisible: boolean;
  primaryId: string | null;
  selectedId: string | null;
  favorites: Record<string, boolean>;
  memberStatuses: Record<string, MemberStatusId>;
  mapSearch: string;
  teamSearch: string;
  expandedId: string | null;

  updates: UpdateFeedItemDto[];
  messagingTarget: string | 'broadcast' | null;
  msgText: string;
  viewingUpdateId: string | null;
  replyText: string;
  shareText: string;
  shareImages: string[];
};

const INITIAL_MEMBER_STATUSES: Record<string, MemberStatusId> = {
  user1: 'active',
  user2: 'searching',
  user3: 'active',
  user4: 'break',
};

function initialState(): BltSessionState {
  return {
    onboardDraft: { ...DEFAULT_ONBOARD_INFO },
    pendingMode: null,
    generatedCode: '',
    codeExpiration: '8',
    requirePhotoIdForTeam: false,
    scannedCode: null,

    team: null,
    brief: null,
    activeTab: 'map',

    userName: '',
    userPhone: '',
    userStatus: 'searching',
    checkedIn: false,
    checkedOut: false,
    myUnitIcon: 'triangle',
    profilePhoto: DEFAULT_PROFILE_PHOTO,
    epAutoFill: true,

    showLabels: true,
    invisible: false,
    primaryId: null,
    selectedId: null,
    favorites: {},
    memberStatuses: { ...INITIAL_MEMBER_STATUSES },
    mapSearch: '',
    teamSearch: '',
    expandedId: null,

    updates: BLT_SEED_UPDATES,
    messagingTarget: null,
    msgText: '',
    viewingUpdateId: null,
    replyText: '',
    shareText: '',
    shareImages: [],
  };
}

type BltSessionActions = {
  setOnboardField: <K extends keyof OnboardInfoFormValues>(field: K, value: OnboardInfoFormValues[K]) => void;
  setOnboardDraft: (patch: Partial<OnboardInfoFormValues>) => void;
  setPendingMode: (mode: 'create' | 'join' | null) => void;
  generateCode: () => string;
  setCodeExpiration: (value: string) => void;
  setRequirePhotoIdForTeam: (value: boolean) => void;
  setScannedCode: (code: string | null) => void;

  joinTeam: (opts: JoinTeamOptions) => void;
  saveBrief: (brief: TeamBriefDto) => void;
  resetSession: () => void;
  setActiveTab: (tab: BltMainTab) => void;

  toggleEmergency: () => void;
  setMemberStatus: (id: string, status: MemberStatusId) => void;
  toggleFavorite: (id: string) => void;
  toggleLabels: () => void;
  toggleInvisible: () => void;
  setPrimaryId: (id: string | null) => void;
  setSelectedId: (id: string | null) => void;
  setMapSearch: (v: string) => void;
  setTeamSearch: (v: string) => void;
  setExpandedId: (id: string | null) => void;

  postUpdate: (item: Omit<UpdateFeedItemDto, 'id' | 'time'>) => void;
  markUpdateRead: (id: string) => void;
  setMessagingTarget: (target: string | 'broadcast' | null) => void;
  setMsgText: (v: string) => void;
  sendMessage: () => void;
  setViewingUpdateId: (id: string | null) => void;
  setReplyText: (v: string) => void;
  sendReply: () => void;
  setShareText: (v: string) => void;
  setShareImages: (images: string[]) => void;
  sendShare: () => void;

  saveProfile: (values: { epName: string; epPhone: string; unitIcon: UnitIconId; epAutoFill: boolean; profilePhoto: string | null }) => void;
  setMyUnitIcon: (id: UnitIconId) => void;
};

type BltSessionContextValue = {
  state: BltSessionState;
  actions: BltSessionActions;
};

const BltSessionContext = React.createContext<BltSessionContextValue | null>(null);

export function BltSessionProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = React.useState<BltSessionState>(initialState);

  const actions = React.useMemo<BltSessionActions>(() => {
    const patch = (p: Partial<BltSessionState> | ((s: BltSessionState) => Partial<BltSessionState>)) =>
      setState((s) => ({ ...s, ...(typeof p === 'function' ? p(s) : p) }));

    return {
      setOnboardField: (field, value) => patch((s) => ({ onboardDraft: { ...s.onboardDraft, [field]: value } })),
      setOnboardDraft: (draftPatch) => patch((s) => ({ onboardDraft: { ...s.onboardDraft, ...draftPatch } })),
      setPendingMode: (mode) => patch({ pendingMode: mode }),
      generateCode: () => {
        const code = genJoinCode();
        patch({ generatedCode: code });
        return code;
      },
      setCodeExpiration: (value) => patch({ codeExpiration: value }),
      setRequirePhotoIdForTeam: (value) => patch({ requirePhotoIdForTeam: value }),
      setScannedCode: (code) => patch({ scannedCode: code }),
      setActiveTab: (tab) => patch({ activeTab: tab }),

      joinTeam: (opts) =>
        patch((s) => ({
          team: {
            partyCode: opts.code,
            teamName: opts.teamName || 'Blue Locate Tactical',
            incidentName: opts.incidentName || '',
          },
          brief: opts.brief !== undefined ? opts.brief : s.brief,
          userName: s.onboardDraft.userName || 'Officer',
          userPhone: `${s.onboardDraft.countryCode} ${s.onboardDraft.phone}`,
          myUnitIcon: s.onboardDraft.unitIcon,
          userStatus: 'searching',
          checkedIn: false,
          checkedOut: false,
          selectedId: null,
          primaryId: null,
          invisible: false,
        })),
      saveBrief: (brief) => patch({ brief }),
      resetSession: () => setState(initialState()),

      toggleEmergency: () =>
        patch((s) => {
          const cancelling = s.userStatus === 'emergency';
          const item: UpdateFeedItemDto = cancelling
            ? {
                id: 'c' + Date.now(),
                type: 'info',
                message: `${s.userName || 'You'} has cancelled their emergency alert.`,
                time: 'Just now',
                author: s.userName,
              }
            : {
                id: 'e' + Date.now(),
                type: 'emergency',
                message: `${s.userName || 'You'} has sent an EMERGENCY ALERT!`,
                time: 'Just now',
                author: s.userName,
              };
          return {
            userStatus: cancelling ? 'active' : 'emergency',
            checkedIn: cancelling ? s.checkedIn : true,
            checkedOut: cancelling ? s.checkedOut : false,
            updates: [item, ...s.updates],
          };
        }),
      setMemberStatus: (id, status) => patch((s) => ({ memberStatuses: { ...s.memberStatuses, [id]: status } })),
      toggleFavorite: (id) => patch((s) => ({ favorites: { ...s.favorites, [id]: !s.favorites[id] } })),
      toggleLabels: () => patch((s) => ({ showLabels: !s.showLabels })),
      toggleInvisible: () => patch((s) => ({ invisible: !s.invisible })),
      setPrimaryId: (id) => patch({ primaryId: id }),
      setSelectedId: (id) => patch({ selectedId: id }),
      setMapSearch: (v) => patch({ mapSearch: v }),
      setTeamSearch: (v) => patch({ teamSearch: v }),
      setExpandedId: (id) => patch((s) => ({ expandedId: s.expandedId === id ? null : id })),

      postUpdate: (item) => patch((s) => ({ updates: [{ ...item, id: 's' + Date.now(), time: 'Just now' }, ...s.updates] })),
      markUpdateRead: (id) => patch((s) => ({ updates: s.updates.map((u) => (u.id === id ? { ...u, isUnread: false } : u)) })),
      setMessagingTarget: (target) => patch({ messagingTarget: target, msgText: '' }),
      setMsgText: (v) => patch({ msgText: v.slice(0, 300) }),
      sendMessage: () =>
        patch((s) => {
          const text = s.msgText.trim();
          if (!text) return {};
          return {
            messagingTarget: null,
            msgText: '',
            updates: [
              {
                id: 'm' + Date.now(),
                type: 'message',
                message: `New message from ${s.userName}`,
                fullMessage: text,
                time: 'Just now',
                author: s.userName,
                isUnread: true,
              },
              ...s.updates,
            ],
          };
        }),
      setViewingUpdateId: (id) => patch({ viewingUpdateId: id, replyText: '' }),
      setReplyText: (v) => patch({ replyText: v.slice(0, 300) }),
      sendReply: () =>
        patch((s) => {
          const text = s.replyText.trim();
          if (!text) return {};
          return {
            viewingUpdateId: null,
            replyText: '',
            updates: [
              { id: 'r' + Date.now(), type: 'message', message: 'Reply sent', fullMessage: text, time: 'Just now', author: s.userName },
              ...s.updates,
            ],
          };
        }),
      setShareText: (v) => patch({ shareText: v.slice(0, 300) }),
      setShareImages: (images) => patch({ shareImages: images.slice(0, 3) }),
      sendShare: () =>
        patch((s) => {
          const text = s.shareText.trim();
          if (!text && s.shareImages.length === 0) return {};
          return {
            shareText: '',
            shareImages: [],
            updates: [
              {
                id: 's' + Date.now(),
                type: 'user',
                message: text || '(photo update)',
                time: 'Just now',
                author: s.userName,
                images: s.shareImages.length ? [...s.shareImages] : undefined,
              },
              ...s.updates,
            ],
          };
        }),

      saveProfile: (values) =>
        patch((s) => ({
          userName: values.epName || s.userName,
          userPhone: values.epPhone || s.userPhone,
          myUnitIcon: values.unitIcon,
          epAutoFill: values.epAutoFill,
          profilePhoto: values.profilePhoto || s.profilePhoto,
        })),
      setMyUnitIcon: (id) => patch({ myUnitIcon: id }),
    };
  }, []);

  const value = React.useMemo(() => ({ state, actions }), [state, actions]);

  return <BltSessionContext.Provider value={value}>{children}</BltSessionContext.Provider>;
}

export function useBltSession(): BltSessionContextValue {
  const ctx = React.useContext(BltSessionContext);
  if (!ctx) throw new Error('useBltSession must be used within a BltSessionProvider');
  return ctx;
}

export { EMPTY_TEAM_BRIEF };
