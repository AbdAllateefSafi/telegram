import { router, useLocalSearchParams } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Pressable, StyleSheet, Switch, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { getInitials } from '@/constants/mock-data';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
export default function ContactProfileScreen() {
  const theme = useTheme();
  const { id, name } = useLocalSearchParams<{ id: string; name?: string }>();
  const [muted, setMuted] = useState(false);

  const displayName = name ?? 'Contact';
  const username = `@${displayName.replace(/\s+/g, '').toLowerCase()}`;

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <SymbolView name={{ ios: 'chevron.left', web: 'chevron_left' }} size={22} tintColor={theme.text} />
        </Pressable>

        <View style={styles.header}>
          <View style={[styles.avatar, { backgroundColor: '#64B5F6' }]}>
            <ThemedText style={styles.avatarText}>{getInitials(displayName)}</ThemedText>
          </View>
          <ThemedText type="title" style={styles.name}>
            {displayName}
          </ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            last seen recently
          </ThemedText>
        </View>

        <View style={[styles.infoCard, { backgroundColor: theme.backgroundElement }]}>
          <View style={styles.infoRow}>
            <ThemedText type="small" themeColor="textSecondary">
              username
            </ThemedText>
            <ThemedText type="smallBold">{username}</ThemedText>
          </View>
          <View style={styles.separator} />
          <View style={styles.infoRow}>
            <ThemedText type="small" themeColor="textSecondary">
              phone
            </ThemedText>
            <ThemedText type="smallBold">+970 59 123 4567</ThemedText>
          </View>
        </View>

        <View style={[styles.infoCard, { backgroundColor: theme.backgroundElement }]}>
          <View style={styles.infoRow}>
            <ThemedText type="smallBold">Notifications</ThemedText>
            <Switch value={!muted} onValueChange={(v) => setMuted(!v)} />
          </View>
        </View>

        <Pressable
          style={[styles.actionRow, { backgroundColor: theme.backgroundElement }]}
          onPress={() => router.push({ pathname: '/(main)/shared-media', params: { id, name: displayName } })}>
          <SymbolView name={{ ios: 'photo.on.rectangle', web: 'photo_library' }} size={20} tintColor="#229ED9" />
          <ThemedText type="smallBold" style={styles.actionText}>
            Shared Media
          </ThemedText>
          <SymbolView name={{ ios: 'chevron.right', web: 'chevron_right' }} size={16} tintColor={theme.textSecondary} />
        </Pressable>

        <Pressable style={styles.backToChat} onPress={() => router.back()}>
          <ThemedText type="linkPrimary">Back to Conversation</ThemedText>
        </Pressable>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1, paddingHorizontal: Spacing.four },
  backButton: { paddingVertical: Spacing.two },
  header: {
    alignItems: 'center',
    marginBottom: Spacing.five,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.three,
  },
  avatarText: { color: '#FFFFFF', fontSize: 32, fontWeight: 'bold' },
  name: { marginBottom: 4 },
  infoCard: {
    borderRadius: 12,
    paddingHorizontal: Spacing.three,
    marginBottom: Spacing.three,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.three,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: 'rgba(128,128,128,0.3)',
  },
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
  backToChat: {
    alignItems: 'center',
    paddingVertical: Spacing.three,
  },
});