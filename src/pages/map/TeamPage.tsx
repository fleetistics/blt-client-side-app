import { useMemo, useState } from 'react';
import { FlatList, Image, Linking, TextInput, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Text } from '@/app.Commons/components/controls/text';
import { ChevronDown, ChevronUp, MapPin, Phone, Star, TriangleAlert, Users } from '@/components/ui/icons';
import { useMissionMapItems, useMissionMembers } from '@/client-side.Commons/services/missions/missionContextService';
import type { MissionMemberItem } from '@/client-side.Commons/services/missions/mission-context';
import { useGetMyFavoriteUserIdsQuery, useSetFavoriteUserMutation } from '@/client-side.Commons/dataLayer/api/company/userFavoriteApi';
import { MapHeader } from './MapHeader';
import { MapBottomTabs } from './MapBottomTabs';

const AVATAR_COLORS = ['#4caf50', '#2196f3', '#ff9800', '#9c27b0', '#e53935', '#00bcd4', '#ff5722', '#607d8b'];
const EMPTY_IDS: number[] = [];

function memberName(m: MissionMemberItem): string {
    const u = m.User;
    const full = [u.FirstName, u.LastName].filter(Boolean).join(' ');
    return full || u.DisplayName || u.UserName || `User ${u.Id}`;
}

function initials(name: string): string {
    const parts = name.trim().split(/\s+/);
    return (parts.length >= 2 ? parts[0][0] + parts[parts.length - 1][0] : name[0] ?? '?').toUpperCase();
}

function formatAgo(unixSeconds?: number): string {
    if (!unixSeconds) return '';
    const diff = Math.max(0, Math.floor(Date.now() / 1000 - unixSeconds));
    if (diff < 60) return 'Active now';
    const min = Math.floor(diff / 60);
    if (min < 60) return `${min} min ago`;
    const hours = Math.floor(min / 60);
    if (hours < 24) return `${hours} h ago`;
    return `${Math.floor(hours / 24)} d ago`;
}

function Avatar({ member }: { member: MissionMemberItem }) {
    const u = member.User;
    const name = memberName(member);
    const url = u.AvatarImage?.PreviewUrl ?? u.AvatarImage?.Url;
    return url ? (
        <Image source={{ uri: url }} className="h-11 w-11 rounded-full" />
    ) : (
        <View className="h-11 w-11 items-center justify-center rounded-full" style={{ backgroundColor: AVATAR_COLORS[(u.Id ?? 0) % AVATAR_COLORS.length] }}>
            <Text className="text-base font-bold text-white">{initials(name)}</Text>
        </View>
    );
}

export function TeamPage() {
    const navigation = useNavigation<any>();
    const members = useMissionMembers();
    const mapItems = useMissionMapItems();
    const { data: favoriteIds = EMPTY_IDS } = useGetMyFavoriteUserIdsQuery();
    const [setFavoriteUser] = useSetFavoriteUserMutation();
    const [search, setSearch] = useState('');
    const [expandedId, setExpandedId] = useState<number | null>(null);

    // userId -> time of the latest location update on the map.
    const lastUpdates = useMemo(() => new Map(mapItems.map((i) => [i.UserId, i.LatestOnMapUpdate])), [mapItems]);
    const favorites = useMemo(() => new Set(favoriteIds), [favoriteIds]);

    // Same logic as pssp: filter by name/phone, favorites first.
    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();
        const list = members.filter((m) => !q || memberName(m).toLowerCase().includes(q) || m.User.Phone?.toLowerCase().includes(q));
        return list
            .map((m, i) => ({ m, i, fav: favorites.has(m.User.Id ?? -1) }))
            .sort((a, b) => (a.fav === b.fav ? a.i - b.i : a.fav ? -1 : 1))
            .map((x) => x.m);
    }, [members, search, favorites]);

    const toggleFavorite = (userId: number, isFavorite: boolean) =>
        setFavoriteUser({ UserId: userId, IsFavorite: !isFavorite });

    const renderItem = ({ item: m }: { item: MissionMemberItem }) => {
        const id = m.User.Id ?? -1;
        const isFav = favorites.has(id);
        const isExpanded = expandedId === id;
        const hasAlert = !!m.Alert && !m.Alert.CompletedDate;
        const ago = formatAgo(lastUpdates.get(id));
        const Chevron = isExpanded ? ChevronUp : ChevronDown;
        return (
            <View className="overflow-hidden rounded-xl border border-border bg-card">
                <TouchableOpacity className="flex-row items-center gap-3 p-3" activeOpacity={0.7} onPress={() => setExpandedId(isExpanded ? null : id)}>
                    <Avatar member={m} />
                    <View className="flex-1 gap-0.5">
                        <View className="flex-row items-center gap-1.5">
                            <Text className="flex-shrink text-base font-bold" numberOfLines={1}>{memberName(m)}</Text>
                            {isFav && <Star size={14} color="#f59e0b" fill="#f59e0b" />}
                            {hasAlert && <TriangleAlert size={14} color="#dc2626" />}
                        </View>
                        {!!ago && <Text className="text-xs text-muted-foreground">{ago}</Text>}
                    </View>
                    <Chevron size={20} color="#6b7280" />
                </TouchableOpacity>
                {isExpanded && (
                    <View className="gap-3 border-t border-border bg-muted p-3">
                        {!!m.User.Phone && (
                            <TouchableOpacity className="flex-row items-center gap-2" onPress={() => Linking.openURL(`tel:${m.User.Phone}`)}>
                                <Phone size={16} color="#6b7280" />
                                <Text className="text-sm text-primary">{m.User.Phone}</Text>
                            </TouchableOpacity>
                        )}
                        <View className="flex-row gap-3">
                            <TouchableOpacity
                                testID={`favorite-${id}`}
                                className="flex-1 flex-row items-center justify-center gap-2 rounded-lg bg-gray-200 py-3"
                                activeOpacity={0.8}
                                onPress={() => toggleFavorite(id, isFav)}
                            >
                                <Star size={16} color="#374151" fill={isFav ? '#374151' : 'none'} />
                                <Text className="font-bold text-gray-700">{isFav ? 'Unfavorite' : 'Favorite'}</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                testID={`find-on-map-${id}`}
                                className="flex-1 flex-row items-center justify-center gap-2 rounded-lg bg-primary py-3"
                                activeOpacity={0.8}
                                onPress={() => navigation.navigate('MainMap', { userId: id })}
                            >
                                <MapPin size={16} color="#fff" />
                                <Text className="font-bold text-white">Find on Map</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
            </View>
        );
    };

    return (
        <View className="flex-1 bg-background">
            <MapHeader />
            <View className="flex-1 gap-3 p-4">
                <Text className="text-lg font-bold">Team Members</Text>
                <TextInput
                    testID="team-search"
                    className="rounded-lg border border-border bg-card px-3 py-2.5 text-sm text-foreground"
                    placeholder="Search by name or phone..."
                    placeholderTextColor="#9ca3af"
                    value={search}
                    onChangeText={setSearch}
                />
                <FlatList
                    data={filtered}
                    keyExtractor={(m) => String(m.User.Id)}
                    renderItem={renderItem}
                    ItemSeparatorComponent={() => <View className="h-2" />}
                    keyboardShouldPersistTaps="handled"
                    ListEmptyComponent={
                        <View className="items-center gap-3 pt-12">
                            <Users size={48} color="#9ca3af" />
                            <Text className="text-sm text-muted-foreground">{search ? 'No members match your search' : 'No team members yet'}</Text>
                        </View>
                    }
                />
            </View>
            <MapBottomTabs activeTab="Team" />
        </View>
    );
}
