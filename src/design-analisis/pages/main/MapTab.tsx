// map (activeView === 'map', inside the "app" screen)
import * as React from 'react';
import { Alert, Image, Linking, Pressable, TextInput, View } from 'react-native';
import { Eye, EyeOff, Mail, MapPin, Phone, Search, Tag, TriangleAlert, Users, X } from 'lucide-react-native';
import { Text } from '@/app.Commons/controls/text';
import { useDraggablePosition } from '@/app.Commons/components/hooks/useDraggablePosition';
import { StatusPill } from '@/design-analisis/controls/status-pill';
import { TriangleIcon } from '@/design-analisis/controls/icons/triangle-icon';
import { MapIconButton } from '@/components/button/map-icon-button';
import { MapMarker } from '@/design-analisis/controls/map-marker';
import { useBltSession } from '@/design-analisis/dataLayer/hooks/bltSessionContext';
import { copyToClipboard } from '@/design-analisis/dataLayer/hooks/clipboard';
import { useAllTeamMembers, useMapMarkers, useSelectedMember } from '@/design-analisis/dataLayer/hooks/useTeamMembers';

const MAP_IMAGE = require('@/design-analisis/assets/map-tampa.png');

export function MapTab() {
  const { state, actions } = useBltSession();
  const all = useAllTeamMembers();
  const markers = useMapMarkers();
  const selected = useSelectedMember();

  const { position: popupPos, setPosition: setPopupPos, panHandlers } = useDraggablePosition({ x: 14, y: 64 });

  const q = state.mapSearch.trim();

  const toggleEmergency = () => {
    if (state.userStatus === 'emergency') {
      Alert.alert('Cancel emergency alert?', undefined, [
        { text: 'No', style: 'cancel' },
        { text: 'Yes', style: 'destructive', onPress: actions.toggleEmergency },
      ]);
    } else {
      Alert.alert('Send emergency alert?', 'This notifies all team members and command center.', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Send', style: 'destructive', onPress: actions.toggleEmergency },
      ]);
    }
  };

  const togglePrimarySelf = () => {
    const doToggle = () => actions.setPrimaryId(state.primaryId === 'current' ? null : 'current');
    if (state.primaryId && state.primaryId !== 'current') {
      Alert.alert('Switch Primary?', undefined, [
        { text: 'No', style: 'cancel' },
        { text: 'Yes', onPress: doToggle },
      ]);
    } else {
      doToggle();
    }
  };

  const togglePrimarySelected = () => {
    if (!selected) return;
    const doToggle = () => {
      actions.setPrimaryId(state.primaryId === selected.id ? null : selected.id);
      actions.setSelectedId(null);
    };
    if (state.primaryId && state.primaryId !== selected.id) {
      Alert.alert('Switch Primary?', undefined, [
        { text: 'No', style: 'cancel' },
        { text: 'Yes', onPress: doToggle },
      ]);
    } else {
      doToggle();
    }
  };

  return (
    <View className="flex-1 bg-[#e5e7eb]">
      <Image source={MAP_IMAGE} className="absolute inset-0 w-full h-full" resizeMode="cover" />

      {markers.map((m) => (
        <MapMarker
          key={m.member.id}
          member={m.member}
          xPct={m.xPct}
          yPct={m.yPct}
          showLabel={state.showLabels}
          isCurrentUser={m.member.isCurrentUser}
          unitIcon={state.myUnitIcon}
          isPrimary={state.primaryId === m.member.id}
          onPress={() => {
            actions.setSelectedId(m.member.id);
            setPopupPos({ x: 14, y: 64 });
          }}
        />
      ))}

      <View className="absolute top-3 left-3 right-[62px] z-20 bg-white rounded-[10px] shadow-lg shadow-black/20 px-3 py-2.5 flex-row items-center gap-2">
        <Search size={13} color="#9ca3af" />
        <TextInput
          value={state.mapSearch}
          onChangeText={actions.setMapSearch}
          placeholder="Search members..."
          className="flex-1 text-[13px] text-[#111827]"
        />
        {q ? (
          <>
            <Pressable onPress={() => actions.setMapSearch('')}>
              <X size={13} color="#6b7280" />
            </Pressable>
            <Text className="text-[11px] text-[#4b5563]">
              {markers.length}/{all.length}
            </Text>
          </>
        ) : (
          <View className="flex-row items-center gap-1.5">
            <Users size={13} color="#4b5563" />
            <Text className="text-[13px] font-semibold text-[#4b5563]">{all.length}</Text>
          </View>
        )}
      </View>

      <View className="absolute top-3 right-3 z-20 gap-2">
        <MapIconButton onPress={actions.toggleLabels}>
          <Tag size={16} color={state.showLabels ? '#2563eb' : '#9ca3af'} />
        </MapIconButton>
        <MapIconButton onPress={actions.toggleInvisible} backgroundColor={state.invisible ? '#1f2937' : '#ffffff'}>
          {state.invisible ? <EyeOff size={16} color="#ffffff" /> : <Eye size={16} color="#4b5563" />}
        </MapIconButton>
        <MapIconButton onPress={togglePrimarySelf}>
          <TriangleIcon fill={state.primaryId ? '#000000' : 'none'} stroke={state.primaryId ? '#000000' : '#9ca3af'} />
        </MapIconButton>
        <MapIconButton
          onPress={toggleEmergency}
          backgroundColor={state.userStatus === 'emergency' ? '#dc2626' : '#ffffff'}
          borderColor="#dc2626"
          borderWidth={2}
        >
          <TriangleIcon fill={state.userStatus === 'emergency' ? '#ffffff' : '#dc2626'} />
        </MapIconButton>
        <MapIconButton onPress={() => actions.setMessagingTarget('broadcast')}>
          <Mail size={16} color="#4b5563" />
        </MapIconButton>
      </View>

      {selected && (
        <View
          {...panHandlers}
          style={{
            position: 'absolute',
            left: popupPos.x,
            top: popupPos.y,
            width: 268,
            backgroundColor: '#ffffff',
            borderRadius: 12,
            borderWidth: selected.status === 'emergency' ? 4 : 1,
            borderColor: selected.status === 'emergency' ? '#dc2626' : '#e5e7eb',
            shadowColor: '#000',
            shadowOpacity: 0.3,
            shadowRadius: 20,
            elevation: 12,
            zIndex: 40,
          }}
        >
          <View className="flex-row items-center justify-between px-3.5 pt-2.5 pb-2 bg-[#f9fafb] rounded-t-xl border-b border-[#e5e7eb]">
            <Text className="text-[14.5px] font-semibold text-[#111827]">{selected.name}</Text>
            <Pressable onPress={() => actions.setSelectedId(null)}>
              <X size={15} color="#9ca3af" />
            </Pressable>
          </View>

          <View className="px-3.5 py-3.5">
            {selected.status === 'emergency' && (
              <View className="flex-row items-center gap-2 bg-[#fee2e2] border border-[#fca5a5] rounded-lg px-2.5 py-1.5 mb-2.5">
                <TriangleAlert size={14} color="#b91c1c" />
                <Text className="text-[#b91c1c] font-bold text-[12.5px]">EMERGENCY ALERT</Text>
              </View>
            )}
            {selected.isCurrentUser && <Text className="text-[12.5px] font-medium text-[#2563eb] mb-2">(You)</Text>}
            {selected.isTeamLead && (
              <Text className="self-start text-[12px] font-semibold text-[#a16207] bg-[#fef9c3] px-2.5 py-0.5 rounded-full mb-2">
                Team Lead
              </Text>
            )}

            <View className="gap-1.5 mb-3">
              <View className="flex-row items-center justify-between gap-2">
                <View className="flex-row items-center gap-2">
                  <Phone size={12} color="#4b5563" />
                  <Text className="text-[13px] text-[#374151]">{selected.phone}</Text>
                </View>
                <Pressable onPress={() => copyToClipboard(selected.phone, 'Phone number')}>
                  <Text className="text-[11.5px] text-[#2563eb]">Copy</Text>
                </Pressable>
              </View>
              <View className="flex-row items-center justify-between gap-2">
                <View className="flex-row items-center gap-2">
                  <MapPin size={12} color="#4b5563" />
                  <Text className="text-[11.5px] text-[#374151]">
                    {selected.lat.toFixed(4)}°, {selected.lng.toFixed(4)}°
                  </Text>
                </View>
                <Pressable onPress={() => copyToClipboard(`${selected.lat.toFixed(6)}, ${selected.lng.toFixed(6)}`, 'GPS coordinates')}>
                  <Text className="text-[11.5px] text-[#2563eb]">Copy</Text>
                </Pressable>
              </View>
              <Text className="text-[11px] text-[#6b7280]">Last update: {selected.lastUpdate}</Text>
              <StatusPill status={selected.status} />
            </View>

            {!selected.isCurrentUser && (
              <View className="gap-2">
                <View className="flex-row gap-2">
                  <Pressable
                    onPress={() => Linking.openURL(`tel:${selected.phone.replace(/[^0-9+]/g, '')}`)}
                    className="flex-1 flex-row items-center justify-center gap-1.5 rounded-lg py-2.5"
                    style={{ backgroundColor: selected.status === 'emergency' ? '#dc2626' : '#2563eb' }}
                  >
                    <Phone size={13} color="#ffffff" />
                    <Text className="text-white text-[13px] font-semibold">Call</Text>
                  </Pressable>
                  <Pressable
                    onPress={() => actions.setMessagingTarget(selected.id)}
                    className="flex-1 flex-row items-center justify-center gap-1.5 bg-[#16a34a] rounded-lg py-2.5"
                  >
                    <Mail size={13} color="#ffffff" />
                    <Text className="text-white text-[13px] font-semibold">Message</Text>
                  </Pressable>
                </View>
                <Pressable
                  onPress={togglePrimarySelected}
                  className="flex-row items-center justify-center gap-1.5 rounded-lg py-2"
                  style={{
                    borderWidth: 2,
                    borderColor: state.primaryId === selected.id ? '#000000' : '#6b7280',
                    backgroundColor: state.primaryId === selected.id ? '#f3f4f6' : '#ffffff',
                  }}
                >
                  <TriangleIcon size={13} fill={state.primaryId === selected.id ? '#000000' : '#374151'} />
                  <Text className="text-[13px] font-semibold" style={{ color: state.primaryId === selected.id ? '#000000' : '#374151' }}>
                    {state.primaryId === selected.id ? 'Clear Primary Target' : 'Set as Primary Target'}
                  </Text>
                </Pressable>
              </View>
            )}
          </View>
        </View>
      )}
    </View>
  );
}
