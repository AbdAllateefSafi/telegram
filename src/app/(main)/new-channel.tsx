import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { CHANNELS, CHATS } from '@/constants/mock-data';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function NewChannelScreen() {
  const theme = useTheme();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  function handleCreate() {
    if (!name.trim()) return;
    const newId = `c${Date.now()}`;

    CHATS.unshift({
      id: newId,
      name: name.trim(),
      lastMessage: 'تم إنشاء القناة',
      time: 'Now',
      isChannel: true,
      color: '#9575CD',
    });

    CHANNELS[newId] = {
      id: newId,
      name: name.trim(),
      description: description.trim() || 'لا يوجد وصف',
      subscriberCount: 1,
      username: `@${name.trim().replace(/\s+/g, '').toLowerCase()}`,
      posts: [],
    };

    router.replace({ pathname: '/(main)/channel-feed/[id]', params: { id: newId } });
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <SymbolView name={{ ios: 'chevron.left', web: 'chevron_left' }} size={22} tintColor={theme.text} />
          </Pressable>
          <ThemedText type="smallBold">New Channel</ThemedText>
          <Pressable onPress={handleCreate} disabled={!name.trim()}>
            <ThemedText type="linkPrimary" style={{ opacity: name.trim() ? 1 : 0.4 }}>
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
            placeholder="Channel Name"
            placeholderTextColor={theme.textSecondary}
            value={name}
            onChangeText={setName}
          />
        </View>

        <TextInput
          style={[
            styles.descriptionInput,
            { color: theme.text, backgroundColor: theme.backgroundElement },
          ]}
          placeholder="Description (optional)"
          placeholderTextColor={theme.textSecondary}
          value={description}
          onChangeText={setDescription}
          multiline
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
  photoPlaceholder: { width: 70, height: 70, borderRadius: 35, justifyContent: 'center', alignItems: 'center' },
  nameInput: { flex: 1, borderBottomWidth: 1, fontSize: 18, paddingVertical: Spacing.two },
  descriptionInput: {
    borderRadius: 10,
    padding: Spacing.three,
    minHeight: 80,
    textAlignVertical: 'top',
  },
});