import { router, useLocalSearchParams } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { CHANNELS, getInitials } from '@/constants/mock-data';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function ChannelFeedScreen() {
  const theme = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const channel = CHANNELS[id];
  const [reactions, setReactions] = useState<Record<string, number>>({});

  if (!channel) return null;

  function handleReact(postId: string, base: number) {
    setReactions((prev) => ({ ...prev, [postId]: (prev[postId] ?? base) + 1 }));
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <SymbolView name={{ ios: 'chevron.left', web: 'chevron_left' }} size={22} tintColor={theme.text} />
          </Pressable>
          <Pressable
            style={styles.headerInfo}
            onPress={() => router.push({ pathname: '/(main)/channel-info', params: { id } })}>
            <View style={[styles.avatar, { backgroundColor: '#9575CD' }]}>
              <ThemedText style={styles.avatarText}>{getInitials(channel.name)}</ThemedText>
            </View>
            <View>
              <ThemedText type="smallBold">{channel.name}</ThemedText>
              <ThemedText type="small" themeColor="textSecondary">
                {channel.subscriberCount.toLocaleString()} subscribers
              </ThemedText>
            </View>
          </Pressable>
        </View>

        <FlatList
          data={channel.posts}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <View style={[styles.post, { backgroundColor: theme.backgroundElement }]}>
              {item.type === 'image' && (
                <View style={[styles.postImage, { backgroundColor: item.color }]}>
                  <SymbolView name={{ ios: 'photo.fill', web: 'image' }} size={36} tintColor="rgba(255,255,255,0.8)" />
                </View>
              )}
              {item.text && <ThemedText style={styles.postText}>{item.text}</ThemedText>}

              <View style={styles.postFooter}>
                <ThemedText type="small" themeColor="textSecondary">
                  {item.time} · {item.views.toLocaleString()} views
                </ThemedText>
                <Pressable style={styles.reactionButton} onPress={() => handleReact(item.id, item.reactions)}>
                  <SymbolView name={{ ios: 'heart.fill', web: 'favorite' }} size={16} tintColor="#E57373" />
                  <ThemedText type="small" style={styles.reactionCount}>
                    {reactions[item.id] ?? item.reactions}
                  </ThemedText>
                </Pressable>
              </View>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.two,
    gap: Spacing.two,
  },
  backButton: { padding: 4 },
  headerInfo: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two },
  avatar: { width: 38, height: 38, borderRadius: 19, justifyContent: 'center', alignItems: 'center' },
  avatarText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 14 },
  list: { paddingVertical: Spacing.three, gap: Spacing.three },
  post: { borderRadius: 14, padding: Spacing.three, marginBottom: Spacing.three },
  postImage: {
    height: 160,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.two,
  },
  postText: { marginBottom: Spacing.two, lineHeight: 22 },
  postFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reactionButton: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  reactionCount: {},
});