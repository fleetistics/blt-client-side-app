// Shared NativeWind class fragments for the Blue Locate Tactical design, so every
// page reaches for the same card/section/button look instead of re-deriving it.
// Colors that need to match the design's exact hex values use Tailwind's arbitrary
// value syntax (e.g. bg-[#2563eb]) since this design's palette is literal, not the
// app-wide shadcn tokens in uiColorScheme/constants.ts.

export const BLT_STYLES = {
  screen: 'flex-1 bg-[#f9fafb]',
  gradientHeaderBg: 'bg-[#1e40af]',

  authCardWrap: 'flex-1 items-center justify-center bg-[#1e40af] px-5',
  authCard: 'w-full bg-white rounded-2xl p-6 shadow-lg',

  card: 'bg-white rounded-xl p-4',
  cardShadow: 'shadow-sm shadow-black/10',

  sectionTitle: 'text-base font-semibold text-[#111827]',
  fieldLabel: 'text-[13px] font-medium text-[#374151] mb-1.5',
  helperText: 'text-[11.5px] text-[#4b5563] mt-1',
  errorText: 'text-[11.5px] font-medium text-[#dc2626] mt-1',

  primaryButton: 'w-full bg-[#2563eb] rounded-[10px] py-3 items-center justify-center active:bg-[#1d4ed8]',
  primaryButtonText: 'text-white text-[15px] font-semibold',

  secondaryButton: 'w-full bg-[#f3f4f6] rounded-[10px] py-3 items-center justify-center active:bg-[#e5e7eb]',
  secondaryButtonText: 'text-[#1f2937] text-[15px] font-semibold',

  destructiveButton: 'w-full bg-[#dc2626] rounded-[10px] py-3 items-center justify-center active:bg-[#b91c1c]',
  destructiveButtonText: 'text-white text-[15px] font-semibold',

  modalOverlay: 'flex-1 bg-black/55 items-center justify-center p-5',
  modalCard: 'w-full bg-white rounded-2xl p-5',

  headerBar: 'bg-[#2563eb] px-4 pb-3.5',
} as const;
