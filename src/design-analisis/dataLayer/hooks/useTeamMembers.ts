import * as React from 'react';
import { useBltSession } from '@/design-analisis/dataLayer/hooks/bltSessionContext';
import { BLT_SEED_MEMBERS, MAP_BOUNDS, type TeamMemberViewDto } from '@/design-analisis/dataLayer/model/teamMemberDto';

const CURRENT_USER_LAT = 27.9506;
const CURRENT_USER_LNG = -82.4572;

/** All team members (current user + roster) with their live status attached. */
export function useAllTeamMembers(): TeamMemberViewDto[] {
  const { state } = useBltSession();

  return React.useMemo(() => {
    const current: TeamMemberViewDto = {
      id: 'current',
      name: state.userName || 'You',
      role: 'You',
      phone: state.userPhone,
      lat: CURRENT_USER_LAT,
      lng: CURRENT_USER_LNG,
      lastSeen: 'Active now',
      lastUpdate: 'Just now',
      photoUrl: state.profilePhoto,
      isTeamLead: false,
      status: state.userStatus,
      isCurrentUser: true,
    };
    const others: TeamMemberViewDto[] = BLT_SEED_MEMBERS.map((m) => ({
      ...m,
      status: state.memberStatuses[m.id] ?? 'active',
      isCurrentUser: false,
    }));
    return [current, ...others];
  }, [state.userName, state.userPhone, state.profilePhoto, state.userStatus, state.memberStatuses]);
}

export type MapMarkerView = {
  member: TeamMemberViewDto;
  xPct: number;
  yPct: number;
};

/** Members visible on the map (search-filtered, current user hidden while invisible/checked out), with projected map position. */
export function useMapMarkers(): MapMarkerView[] {
  const { state } = useBltSession();
  const all = useAllTeamMembers();

  return React.useMemo(() => {
    const q = state.mapSearch.trim().toLowerCase();
    const matched = all.filter((u) => !q || u.name.toLowerCase().includes(q) || u.phone.includes(q));
    const visible = matched.filter((u) => !(u.isCurrentUser && (state.invisible || state.checkedOut)));

    return visible.map((member) => {
      const xP = ((member.lng - MAP_BOUNDS.minLng) / (MAP_BOUNDS.maxLng - MAP_BOUNDS.minLng)) * 100;
      const yP = ((MAP_BOUNDS.maxLat - member.lat) / (MAP_BOUNDS.maxLat - MAP_BOUNDS.minLat)) * 100;
      return {
        member,
        xPct: Math.max(6, Math.min(94, xP)),
        yPct: Math.max(8, Math.min(88, yP)),
      };
    });
  }, [all, state.mapSearch, state.invisible, state.checkedOut]);
}

/** Team roster filtered by the Team tab's search box, favorites sorted first. */
export function useFilteredTeamRoster(): TeamMemberViewDto[] {
  const { state } = useBltSession();
  const all = useAllTeamMembers();

  return React.useMemo(() => {
    const tq = state.teamSearch.trim().toLowerCase();
    return all
      .filter((m) => !m.isCurrentUser)
      .filter((m) => !tq || m.name.toLowerCase().includes(tq) || m.phone.includes(tq))
      .sort((a, b) => {
        const af = state.favorites[a.id] ? 0 : 1;
        const bf = state.favorites[b.id] ? 0 : 1;
        if (af !== bf) return af - bf;
        return a.name.localeCompare(b.name);
      });
  }, [all, state.teamSearch, state.favorites]);
}

export function useSelectedMember(): TeamMemberViewDto | null {
  const { state } = useBltSession();
  const all = useAllTeamMembers();
  return React.useMemo(() => all.find((u) => u.id === state.selectedId) ?? null, [all, state.selectedId]);
}
