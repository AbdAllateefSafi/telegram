import { router, useLocalSearchParams } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Pressable, StyleSheet, Switch, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { CHANNELS, getInitials } from '@/constants/mock-data';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function ChannelInfoScreen() {
  const theme = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const channel = CHANNELS[id];
  const [notifications, setNotifications] = useState(true);

  if (!channel) return null;

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <SymbolView name={{ ios: 'chevron.left', web: 'chevron_left' }} size={22} tintColor={theme.text} />
        </Pressable>

        <View style={styles.header}>
          <View style={[styles.avatar, { backgroundColor: '#9575CD' }]}>
            <ThemedText style={styles.avatarText}>{getInitials(channel.name)}</ThemedText>
          </View>
          <ThemedText type="title" style={styles.name}>
            {channel.name}
          </ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            {channel.subscriberCount.toLocaleString()} subscribers
          </ThemedText>
        </View>

        <View style={[styles.infoCard, { backgroundColor: theme.backgroundElement }]}>
          <View style={styles.infoRow}>
            <ThemedText type="small" themeColor="textSecondary">
              description
            </ThemedText>
            <ThemedText type="smallBold" style={styles.descriptionValue}>
              {channel.description}
            </ThemedText>
          </View>
          <View style={styles.separator} />
          <View style={styles.infoRow}>
            <ThemedText type="small" themeColor="textSecondary">
              link
            </ThemedText>
            <ThemedText type="linkPrimary">{channel.username}</ThemedText>
          </View>
        </View>

        <View style={[styles.infoCard, { backgroundColor: theme.backgroundElement }]}>
          <View style={styles.infoRow}>
            <ThemedText type="smallBold">Notifications</ThemedText>
            <Switch value={notifications} onValueChange={setNotifications} />
          </View>
        </View>

        <Pressable style={styles.backToFeed} onPress={() => router.back()}>
          <ThemedText type="linkPrimary">Back to Feed</ThemedText>
        </Pressable>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1, paddingHorizontal: Spacing.four },
  backButton: { paddingVertical: Spacing.two },
  header: { alignItems: 'center', marginBottom: Spacing.five },
  avatar: { width: 100, height: 100, borderRadius: 50, justifyContent: 'center', alignItems: 'center', marginBottom: Spacing.three },
  avatarText: { color: '#FFFFFF', fontSize: 32, fontWeight: 'bold' },
  name: { marginBottom: 4 },
  infoCard: { borderRadius: 12, paddingHorizontal: Spacing.three, marginBottom: Spacing.three },
  infoRow: { paddingVertical: Spacing.three, gap: 4 },
  descriptionValue: { marginTop: 4 },
  separator: { height: StyleSheet.hairlineWidth, backgroundColor: 'rgba(128,128,128,0.3)' },
  backToFeed: { alignItems: 'center', paddingVertical: Spacing.three },
});