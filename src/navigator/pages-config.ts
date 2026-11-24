import { InitialPage } from '@/pages/test/InitialPage';
import { RootPage } from '@/pages/test/RootPage';
import { EditUserProfile } from '@/pages/user/EditUserProfile';
import { ReportIssuePage } from '@/pages/core/ReportIssuePage';
import { CrashTestPage } from '@/pages/test/CrashTestPage';
import { MapPage } from '@/pages/map/MapPage';
import { JoinTeamPage } from '@/pages/team/join-team';

// Blue Locate Tactical design import (new-gen-designs/blue_locate_tactical-CP-013)
// — see design-analisis/pages. Every screen/modal from the source design's App.jsx
// state machine is its own stack route here; design-analisis/dataLayer/hooks/
// bltSessionContext.tsx (mounted in main-router.tsx) shares state between them the
// way that design's single class component used to via this.state/this.setState.
import { SplashPage as BltSplashPage } from '@/design-analisis/pages/onboarding/SplashPage';
import { IntroPage as BltIntroPage } from '@/design-analisis/pages/onboarding/IntroPage';
import { ChoosePage as BltChoosePage } from '@/design-analisis/pages/onboarding/ChoosePage';
import { TermsPage as BltTermsPage } from '@/design-analisis/pages/onboarding/TermsPage';
import { CreateTeamInfoPage as BltCreateTeamInfoPage } from '@/design-analisis/pages/onboarding/CreateTeamInfoPage';
import { CreateTeamCodePage as BltCreateTeamCodePage } from '@/design-analisis/pages/onboarding/CreateTeamCodePage';
import { JoinTeamInfoPage as BltJoinTeamInfoPage } from '@/design-analisis/pages/onboarding/JoinTeamInfoPage';
import { JoinTeamCodePage as BltJoinTeamCodePage } from '@/design-analisis/pages/onboarding/JoinTeamCodePage';
import { TeamBriefPage as BltTeamBriefPage } from '@/design-analisis/pages/onboarding/TeamBriefPage';
import { BltMainPage } from '@/design-analisis/pages/main/BltMainPage';
import { QrScanModal as BltQrScanModal } from '@/design-analisis/pages/modals/QrScanModal';
import { MessageComposeModal as BltMessageComposeModal } from '@/design-analisis/pages/modals/MessageComposeModal';
import { UpdateViewModal as BltUpdateViewModal } from '@/design-analisis/pages/modals/UpdateViewModal';
import { ShareUpdateModal as BltShareUpdateModal } from '@/design-analisis/pages/modals/ShareUpdateModal';
import { BriefEditModal as BltBriefEditModal } from '@/design-analisis/pages/modals/BriefEditModal';
import { TeamLeadInfoModal as BltTeamLeadInfoModal } from '@/design-analisis/pages/modals/TeamLeadInfoModal';
import { EditProfileModal as BltEditProfileModal } from '@/design-analisis/pages/modals/EditProfileModal';
import { SettingsModal as BltSettingsModal } from '@/design-analisis/pages/modals/SettingsModal';
import { LicenseModal as BltLicenseModal } from '@/design-analisis/pages/modals/LicenseModal';
import { LeaveTeamModal as BltLeaveTeamModal } from '@/design-analisis/pages/modals/LeaveTeamModal';

export type NavigatorPages = {
    TfTestingPage: undefined;
    InitialPage: undefined;
    RootPage: undefined;
    EditUserProfile: undefined;
    ReportIssuePage: { issueContext?: string } | undefined;
    CrashTestPage: undefined;
    MainMap: { userId?: number } | undefined;
    TermsOfUse: { nextPageName?: string };
    EditProfile: undefined;
    JoinSearchParty_UserInfo:undefined;
    JoinSearchParty: { joinKey?: string };
    JoinTeamPage: { joinKey?: string } | undefined;
    CreateSearchParty_UserInfo: undefined;
    CreateSearchParty_ShowCode: undefined;
    CreateSearchParty_Details: undefined;
    //InitialSearchParty: undefined;
    UserActiveSearchPartyInfo: undefined;
    TeamPage: undefined;
    UpdatesPage: undefined;
    SettingsPage: undefined;

    // Blue Locate Tactical (design-analisis/pages) — comments above each entry give
    // the source design's screen/modal key from App.jsx.
    BltSplashPage: undefined; // splash
    BltIntroPage: undefined; // intro
    BltChoosePage: undefined; // choose
    BltTermsPage: undefined; // terms
    BltCreateTeamInfoPage: undefined; // create-info
    BltCreateTeamCodePage: undefined; // create-code
    BltJoinTeamInfoPage: undefined; // join-info
    BltJoinTeamCodePage: undefined; // join-code
    BltTeamBriefPage: undefined; // brief
    BltMainPage: undefined; // app (map/home/team/updates tabs live inside this one route)
    BltQrScanModal: undefined; // showQR
    BltMessageComposeModal: undefined; // messaging
    BltUpdateViewModal: undefined; // viewing
    BltShareUpdateModal: undefined; // showShare
    BltBriefEditModal: undefined; // showBriefEdit
    BltTeamLeadInfoModal: undefined; // showCreatorModal
    BltEditProfileModal: undefined; // showEdit
    BltSettingsModal: undefined; // showSettings
    BltLicenseModal: undefined; // showLicense
    BltLeaveTeamModal: undefined; // showLeave
}
const corePages: NavigatorItem[] = [

    {
        name: 'InitialPage',
        component: InitialPage
    },
    {
        name: 'RootPage',
        component: RootPage
    },
    {
        name: 'EditUserProfile',
        component: EditUserProfile
    },
    {
        name: 'ReportIssuePage',
        component: ReportIssuePage
    },
    {
        name: 'CrashTestPage',
        component: CrashTestPage
    },
    {
        name: 'MainMap',
        component: MapPage
    },
    {
        name: 'JoinTeamPage',
        component: JoinTeamPage
    },

    // Blue Locate Tactical — onboarding flow (regular push transitions).
    { name: 'BltSplashPage', component: BltSplashPage },
    { name: 'BltIntroPage', component: BltIntroPage },
    { name: 'BltChoosePage', component: BltChoosePage },
    { name: 'BltTermsPage', component: BltTermsPage },
    { name: 'BltCreateTeamInfoPage', component: BltCreateTeamInfoPage },
    { name: 'BltCreateTeamCodePage', component: BltCreateTeamCodePage },
    { name: 'BltJoinTeamInfoPage', component: BltJoinTeamInfoPage },
    { name: 'BltJoinTeamCodePage', component: BltJoinTeamCodePage },
    { name: 'BltTeamBriefPage', component: BltTeamBriefPage },
    { name: 'BltMainPage', component: BltMainPage },

    // Blue Locate Tactical — modals (transparent overlay presentation; each page
    // renders its own dimmed backdrop + centered card, so the stack behind stays visible).
    { name: 'BltQrScanModal', component: BltQrScanModal, options: { presentation: 'transparentModal', animation: 'fade' } },
    { name: 'BltMessageComposeModal', component: BltMessageComposeModal, options: { presentation: 'transparentModal', animation: 'fade' } },
    { name: 'BltUpdateViewModal', component: BltUpdateViewModal, options: { presentation: 'transparentModal', animation: 'fade' } },
    { name: 'BltShareUpdateModal', component: BltShareUpdateModal, options: { presentation: 'transparentModal', animation: 'fade' } },
    { name: 'BltBriefEditModal', component: BltBriefEditModal, options: { presentation: 'transparentModal', animation: 'fade' } },
    { name: 'BltTeamLeadInfoModal', component: BltTeamLeadInfoModal, options: { presentation: 'transparentModal', animation: 'fade' } },
    { name: 'BltEditProfileModal', component: BltEditProfileModal, options: { presentation: 'transparentModal', animation: 'fade' } },
    { name: 'BltSettingsModal', component: BltSettingsModal, options: { presentation: 'modal' } },
    { name: 'BltLicenseModal', component: BltLicenseModal, options: { presentation: 'transparentModal', animation: 'fade' } },
    { name: 'BltLeaveTeamModal', component: BltLeaveTeamModal, options: { presentation: 'transparentModal', animation: 'fade' } }
];


export const screensLinks = {
    JoinSearchParty: 'JoinSearchParty/:joinKey'
};

export const appPages: NavigatorItem[] = corePages;

export const appCorePages: NavigatorItem[] = corePages; //.concat(devPages, pgSystem, pgSelectors, pgMap, pgCoreOthers);

export type BaseNavigatorPageProps = {
    title: string,
}
export type NavigatorItem = {
    name?: keyof NavigatorPages,
    component?: any,
    children?: NavigatorItem[];
    options?: any,
    initialParams?: any,
    _description?: string,
    _title?: string,
    _isNotForMenu?: boolean,
    _kbItemKey?: string
};
