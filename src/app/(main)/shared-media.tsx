import { router, useLocalSearchParams } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { SHARED_FILES, SHARED_LINKS, SHARED_MEDIA } from '@/constants/mock-data';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Tab = 'media' | 'files' | 'links';

export default function SharedMediaScreen() {
  const theme = useTheme();
  const { name } = useLocalSearchParams<{ name?: string }>();
  const [tab, setTab] = useState<Tab>('media');

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <SymbolView name={{ ios: 'chevron.left', web: 'chevron_left' }} size={22} tintColor={theme.text} />
          </Pressable>
          <ThemedText type="smallBold">{name ?? 'Shared Media'}</ThemedText>
          <View style={{ width: 22 }} />
        </View>

        <View style={styles.tabs}>
          {(['media', 'files', 'links'] as Tab[]).map((t) => (
            <Pressable key={t} style={styles.tabButton} onPress={() => setTab(t)}>
              <ThemedText
                type="smallBold"
                themeColor={tab === t ? 'text' : 'textSecondary'}
                style={[styles.tabLabel, tab === t && { borderBottomColor: '#229ED9', borderBottomWidth: 2 }]}>
                {t === 'media' ? 'Media' : t === 'files' ? 'Files' : 'Links'}
              </ThemedText>
            </Pressable>
          ))}
        </View>

        {tab === 'media' && (
          <FlatList
            data={SHARED_MEDIA}
            keyExtractor={(item) => item.id}
            numColumns={3}
            renderItem={({ item, index }) => (
              <Pressable
                style={[styles.thumbnail, { backgroundColor: item.color }]}
                onPress={() => router.push({ pathname: '/(main)/media-viewer/[index]', params: { index: String(index) } })}>
                <SymbolView name={{ ios: 'photo.fill', web: 'image' }} size={24} tintColor="rgba(255,255,255,0.8)" />
              </Pressable>
            )}
          />
        )}

        {tab === 'files' && (
          <FlatList
            data={SHARED_FILES}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.fileRow}>
                <SymbolView name={{ ios: 'doc.fill', web: 'description' }} size={28} tintColor="#229ED9" />
                <View style={styles.fileInfo}>
                  <ThemedText type="smallBold" numberOfLines={1}>
                    {item.name}
                  </ThemedText>
                  <ThemedText type="small" themeColor="textSecondary">
                    {item.size} · {item.time}
                  </ThemedText>
                </View>
              </View>
            )}
          />
        )}

        {tab === 'links' && (
          <FlatList
            data={SHARED_LINKS}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={[styles.linkRow, { backgroundColor: theme.backgroundElement }]}>
                <SymbolView name={{ ios: 'link', web: 'link' }} size={22} tintColor="#229ED9" />
                <View style={styles.fileInfo}>
                  <ThemedText type="smallBold" numberOfLines={1}>
                    {item.title}
                  </ThemedText>
                  <ThemedText type="small" themeColor="textSecondary">
                    {item.url}
                  </ThemedText>
                </View>
              </View>
            )}
          />
        )}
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
  tabs: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: Spacing.three,
  },
  tabButton: { paddingVertical: Spacing.two },
  tabLabel: { paddingBottom: 4 },
  thumbnail: {
    flex: 1 / 3,
    aspectRatio: 1,
    margin: 2,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
  },
  fileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingVertical: Spacing.three,
  },
  fileInfo: { flex: 1 },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    padding: Spacing.three,
    borderRadius: 10,
    marginBottom: Spacing.two,
  },
});



