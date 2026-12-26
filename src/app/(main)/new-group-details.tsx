import { router, useLocalSearchParams } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { CHATS, CONTACTS, GROUPS, GROUP_MESSAGES, getInitials } from '@/constants/mock-data';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function NewGroupDetailsScreen() {
  const theme = useTheme();
  const { memberIds } = useLocalSearchParams<{ memberIds: string }>();
  const [groupName, setGroupName] = useState('');

  const selectedIds = memberIds ? memberIds.split(',') : [];
  const selectedMembers = CONTACTS.filter((c) => selectedIds.includes(c.id));

  function handleCreate() {
    if (!groupName.trim()) return;

    const newId = `g${Date.now()}`;

    CHATS.unshift({
      id: newId,
      name: groupName.trim(),
      lastMessage: 'تم إنشاء المجموعة',
      time: 'Now',
      isGroup: true,
      color: '#64B5F6',
    });

    GROUPS[newId] = {
      id: newId,
      name: groupName.trim(),
      description: 'مجموعة جديدة',
      members: [
        { id: 'me', name: 'You', color: '#229ED9', isAdmin: true },
        ...selectedMembers.map((m) => ({ id: m.id, name: m.name, color: m.color })),
      ],
    };

    GROUP_MESSAGES[newId] = [];

    router.replace({ pathname: '/(main)/group-chat/[id]', params: { id: newId, name: groupName.trim() } });
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <SymbolView name={{ ios: 'chevron.left', web: 'chevron_left' }} size={22} tintColor={theme.text} />
          </Pressable>
          <ThemedText type="smallBold">New Group</ThemedText>
          <Pressable onPress={handleCreate} disabled={!groupName.trim()}>
            <ThemedText type="linkPrimary" style={{ opacity: groupName.trim() ? 1 : 0.4 }}>
              Create
            </ThemedText>
          </Pressable>
        </View>

        <View style={styles.photoSection}>
          <View style={[styles.photoPlaceholder, { backgroundColor: theme.backgroundElement }]}>
            <SymbolView name={{ ios: 'camera.fill', web: 'photo_camera' }} size={28} tintColor={theme.textSecondary} />
          </View>
          <TextInput
            style={[styles.nameInput, { color: theme.text, borderColor: theme.backgroundSelected }]}
            placeholder="Group Name"
            placeholderTextColor={theme.textSecondary}
            value={groupName}
            onChangeText={setGroupName}
          />
        </View>

        <ThemedText type="small" themeColor="textSecondary" style={styles.sectionLabel}>
          {selectedMembers.length} Members
        </ThemedText>

        <View style={styles.membersRow}>
          {selectedMembers.map((m) => (
            <View key={m.id} style={styles.memberChip}>
              <View style={[styles.avatar, { backgroundColor: m.color }]}>
                <ThemedText style={styles.avatarText}>{getInitials(m.name)}</ThemedText>
              </View>
              <ThemedText type="small" numberOfLines={1} style={styles.memberChipName}>
                {m.name}
              </ThemedText>
            </View>
          ))}
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1, paddingHorizontal: Spacing.four },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.two,
  },
  backButton: { padding: 4 },
  photoSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    marginVertical: Spacing.four,
  },
  photoPlaceholder: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nameInput: {
    flex: 1,
    borderBottomWidth: 1,
    fontSize: 18,
    paddingVertical: Spacing.two,
  },
  sectionLabel: { marginBottom: Spacing.two },
  membersRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.three,
  },
  memberChip: { alignItems: 'center', width: 64 },
  avatar: { width: 48, height: 48, borderRadius: 24, justifyContent: 'center', alignItems: 'center', marginBottom: 4 },
  avatarText: { color: '#FFFFFF', fontWeight: 'bold' },
  memberChipName: { textAlign: 'center' },
});