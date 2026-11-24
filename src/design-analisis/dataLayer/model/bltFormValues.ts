import type { UploadedMediaDto } from '@/app.Commons/dataLayer/model/uploadedMediaDto';
import type { UnitIconId } from './teamMemberDto';

// react-hook-form value shapes for the Blue Locate Tactical onboarding + profile forms.
// Kept separate from the runtime session state in useBltSession: these are local,
// per-screen drafts submitted into that shared session on save/next.
//
// Photo fields use UploadedMediaDto[] (app.Commons/controls/image/media-selector's
// value shape) rather than a plain string, per the instruction to use MediaSelector
// for image selection; helpers/mediaHelpers.ts converts the single selected item to
// the plain display URL the session context stores.

export type OnboardInfoFormValues = {
  teamName?: string;
  incidentName?: string;
  userName: string;
  countryCode: string;
  phone: string;
  requirePhotoID: boolean;
  photoID: UploadedMediaDto[];
  unitIcon: UnitIconId;
};

export const DEFAULT_ONBOARD_INFO: OnboardInfoFormValues = {
  teamName: '',
  incidentName: '',
  userName: '',
  countryCode: '+1',
  phone: '',
  requirePhotoID: false,
  photoID: [],
  unitIcon: 'triangle',
};

export type CreateCodeFormValues = {
  codeExpiration: string;
  requirePhotoID: boolean;
};

export type JoinCodeFormValues = {
  joinCode: string;
};

export type EditProfileFormValues = {
  epName: string;
  epPhone: string;
  unitIcon: UnitIconId;
  epAutoFill: boolean;
  profilePhoto: UploadedMediaDto[];
};

export type MessageFormValues = {
  text: string;
};

export type ShareUpdateFormValues = {
  text: string;
  images: UploadedMediaDto[];
};

export const COUNTRY_CODE_OPTIONS: { value: string; label: string }[] = [
  { value: '+1', label: '+1 (US/CA)' },
  { value: '+44', label: '+44 (UK)' },
  { value: '+61', label: '+61 (AU)' },
  { value: '+81', label: '+81 (JP)' },
  { value: '+86', label: '+86 (CN)' },
  { value: '+33', label: '+33 (FR)' },
  { value: '+49', label: '+49 (DE)' },
  { value: '+91', label: '+91 (IN)' },
  { value: '+52', label: '+52 (MX)' },
  { value: '+34', label: '+34 (ES)' },
  { value: '+39', label: '+39 (IT)' },
  { value: '+55', label: '+55 (BR)' },
];

export const CODE_EXPIRATION_OPTIONS = ['8', '16', '24', '32', '40', '48', '56', '64', '72'].map((h) => ({
  value: h,
  label: `${h} Hours`,
}));

export const SEX_OPTIONS = ['', 'Male', 'Female', 'Other', 'Unknown'].map((v) => ({ value: v, label: v || 'Select' }));
export const RACE_OPTIONS = ['', 'White', 'Black', 'Hispanic', 'Asian', 'Other', 'Unknown'].map((v) => ({
  value: v,
  label: v || 'Select',
}));
