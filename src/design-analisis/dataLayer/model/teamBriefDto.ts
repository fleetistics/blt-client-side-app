export type TeamBriefDto = {
  name: string;
  age: string;
  sex: string;
  race: string;
  desc: string;
  lastLocation: string;
  lastDateSeen: string;
  lastSeenTime: string;
  vehicle: string;
  plate: string;
  weapons: string;
  features: string;
  instructions: string;
  rally: string;
  raidAddr: string;
  notes: string;
  photo: string | null;
  teamLeadName: string;
  teamLeadPhone: string;
  teamLeadEmail: string;
  teamLeadNotes: string;
};

export const EMPTY_TEAM_BRIEF: TeamBriefDto = {
  name: '',
  age: '',
  sex: '',
  race: '',
  desc: '',
  lastLocation: '',
  lastDateSeen: '',
  lastSeenTime: '',
  vehicle: '',
  plate: '',
  weapons: '',
  features: '',
  instructions: '',
  rally: '',
  raidAddr: '',
  notes: '',
  photo: null,
  teamLeadName: '',
  teamLeadPhone: '',
  teamLeadEmail: '',
  teamLeadNotes: '',
};

import type { UploadedMediaDto } from '@/app.Commons/dataLayer/model/uploadedMediaDto';

// Form-facing shape for TeamBriefPage / BriefEditModal: `photo` is a MediaSelector
// value (UploadedMediaDto[]) instead of the plain display URL stored on TeamBriefDto.
export type TeamBriefFormValues = Omit<TeamBriefDto, 'photo'> & { photo: UploadedMediaDto[] };

export type TeamBriefLine = { label: string; text: string };

export function briefToDisplayLines(b: TeamBriefDto): { briefLines: TeamBriefLine[]; raidLines: TeamBriefLine[]; teamLeadLines: TeamBriefLine[] } {
  const briefLines: TeamBriefLine[] = [];
  const raidLines: TeamBriefLine[] = [];
  const teamLeadLines: TeamBriefLine[] = [];

  const idBits = [b.name, b.age && `${b.age} yrs`, b.sex, b.race].filter(Boolean).join(', ');
  if (idBits) briefLines.push({ label: 'Name', text: idBits });
  if (b.desc) briefLines.push({ label: 'Description', text: b.desc });
  if (b.lastLocation) briefLines.push({ label: 'Last Seen', text: b.lastLocation + (b.lastSeenTime ? ' at ' + b.lastSeenTime : '') });
  if (b.lastDateSeen) briefLines.push({ label: 'Date', text: b.lastDateSeen });
  if (b.vehicle) briefLines.push({ label: 'Vehicle', text: b.vehicle });
  if (b.plate) briefLines.push({ label: 'Plate', text: b.plate });
  if (b.weapons) briefLines.push({ label: 'Weapons', text: b.weapons });
  if (b.features) briefLines.push({ label: 'Unique Features', text: b.features });
  if (b.instructions) briefLines.push({ label: 'Special Instructions', text: b.instructions });
  if (b.notes) briefLines.push({ label: 'Notes', text: b.notes });
  if (b.rally) raidLines.push({ label: 'Rally Point', text: b.rally });
  if (b.raidAddr) raidLines.push({ label: 'Raid Address', text: b.raidAddr });
  if (b.teamLeadName) teamLeadLines.push({ label: 'Name', text: b.teamLeadName });
  if (b.teamLeadPhone) teamLeadLines.push({ label: 'Phone', text: b.teamLeadPhone });
  if (b.teamLeadEmail) teamLeadLines.push({ label: 'Email', text: b.teamLeadEmail });
  if (b.teamLeadNotes) teamLeadLines.push({ label: 'Notes', text: b.teamLeadNotes });

  return { briefLines, raidLines, teamLeadLines };
}
