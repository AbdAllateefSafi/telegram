import { router, useLocalSearchParams } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { GROUPS, getInitials } from '@/constants/mock-data';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function GroupInfoScreen() {
  const theme = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const group = GROUPS[id];

  if (!group) return null;

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <SymbolView name={{ ios: 'chevron.left', web: 'chevron_left' }} size={22} tintColor={theme.text} />
        </Pressable>

        <View style={styles.header}>
          <View style={[styles.avatar, { backgroundColor: '#64B5F6' }]}>
            <ThemedText style={styles.avatarText}>{getInitials(group.name)}</ThemedText>
          </View>
          <ThemedText type="title" style={styles.name}>
            {group.name}
          </ThemedText>
          <ThemedText type="small" themeColor="textSecondary" style={styles.description}>
            {group.description}
          </ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            {group.members.length} members
          </ThemedText>
        </View>

        <Pressable
          style={[styles.actionRow, { backgroundColor: theme.backgroundElement }]}
          onPress={() => router.push({ pathname: '/(main)/shared-media', params: { id, name: group.name } })}>
          <SymbolView name={{ ios: 'photo.on.rectangle', web: 'photo_library' }} size={20} tintColor="#229ED9" />
          <ThemedText type="smallBold" style={styles.actionText}>
            Shared Media
          </ThemedText>
          <SymbolView name={{ ios: 'chevron.right', web: 'chevron_right' }} size={16} tintColor={theme.textSecondary} />
        </Pressable>

        <ThemedText type="small" themeColor="textSecondary" style={styles.sectionLabel}>
          Members
        </ThemedText>

        <FlatList
          data={group.members}
          keyExtractor={(m) => m.id}
          renderItem={({ item }) => (
            <View style={styles.memberRow}>
              <View style={[styles.memberAvatar, { backgroundColor: item.color }]}>
                <ThemedText style={styles.memberAvatarText}>{getInitials(item.name)}</ThemedText>
              </View>
              <ThemedText type="smallBold" style={styles.memberName}>
                {item.name}
              </ThemedText>
              {item.isAdmin && (
                <View style={[styles.adminBadge, { backgroundColor: theme.backgroundElement }]}>
                  <ThemedText type="small" themeColor="textSecondary">
                    admin
                  </ThemedText>
                </View>
              )}
            </View>
          )}
        />
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1, paddingHorizontal: Spacing.four },
  backButton: { paddingVertical: Spacing.two },
  header: { alignItems: 'center', marginBottom: Spacing.four },
  avatar: { width: 100, height: 100, borderRadius: 50, justifyContent: 'center', alignItems: 'center', marginBottom: Spacing.three },
  avatarText: { color: '#FFFFFF', fontSize: 32, fontWeight: 'bold' },
  name: { marginBottom: 4 },
  description: { textAlign: 'center', marginBottom: 4 },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    borderRadius: 12,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
    marginBottom: Spacing.three,
  },
  actionText: { flex: 1, color: '#229ED9' },
  sectionLabel: { marginBottom: Spacing.two },
  memberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingVertical: Spacing.two,
  },
  memberAvatar: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  memberAvatarText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 13 },
  memberName: { flex: 1 },
  adminBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 },
});