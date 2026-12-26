import { router, useLocalSearchParams } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { SHARED_MEDIA } from '@/constants/mock-data';
import { Spacing } from '@/constants/theme';

export default function MediaViewerScreen() {
  const { index } = useLocalSearchParams<{ index: string }>();
  const [current, setCurrent] = useState(Number(index) || 0);

  const item = SHARED_MEDIA[current];
  const canPrev = current > 0;
  const canNext = current < SHARED_MEDIA.length - 1;

  if (!item) return null;

  return (
    <ThemedView style={[styles.container, { backgroundColor: '#000000' }]}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.closeButton}>
            <SymbolView name={{ ios: 'xmark', web: 'close' }} size={24} tintColor="#FFFFFF" />
          </Pressable>
          <ThemedText style={styles.counter}>
            {current + 1} / {SHARED_MEDIA.length}
          </ThemedText>
          <View style={{ width: 24 }} />
        </View>

        <View style={styles.imageArea}>
          <Pressable
            disabled={!canPrev}
            onPress={() => setCurrent((c) => c - 1)}
            style={[styles.navButton, styles.navLeft]}>
            {canPrev && <SymbolView name={{ ios: 'chevron.left', web: 'chevron_left' }} size={28} tintColor="#FFFFFF" />}
          </Pressable>

          <View style={[styles.fullImage, { backgroundColor: item.color }]}>
            <SymbolView name={{ ios: 'photo.fill', web: 'image' }} size={64} tintColor="rgba(255,255,255,0.7)" />
          </View>

          <Pressable
            disabled={!canNext}
            onPress={() => setCurrent((c) => c + 1)}
            style={[styles.navButton, styles.navRight]}>
            {canNext && <SymbolView name={{ ios: 'chevron.right', web: 'chevron_right' }} size={28} tintColor="#FFFFFF" />}
          </Pressable>
        </View>

        <View style={styles.footer}>
          {item.caption && <ThemedText style={styles.caption}>{item.caption}</ThemedText>}
          <ThemedText style={styles.date}>{item.time}</ThemedText>
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1, paddingHorizontal: Spacing.three },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.two,
  },
  closeButton: { padding: 4 },
  counter: { color: '#FFFFFF' },
  imageArea: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  navButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  navLeft: {},
  navRight: {},
  fullImage: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  footer: {
    paddingVertical: Spacing.four,
    alignItems: 'center',
  },
  caption: { color: '#FFFFFF', marginBottom: 4, fontSize: 15 },
  date: { color: 'rgba(255,255,255,0.6)', fontSize: 13 },
});