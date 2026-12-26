import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { CHATS, getInitials } from '@/constants/mock-data';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function GlobalSearchScreen() {
  const theme = useTheme();
  const [query, setQuery] = useState('');

  const chatResults = useMemo(
    () => CHATS.filter((c) => c.name.toLowerCase().includes(query.toLowerCase())),
    [query],
  );
  const messageResults = useMemo(
    () => CHATS.filter((c) => c.lastMessage.toLowerCase().includes(query.toLowerCase())),
    [query],
  );

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.searchRow}>
          <Pressable onPress={() => router.back()} style={styles.cancelButton}>
            <ThemedText type="linkPrimary">Cancel</ThemedText>
          </Pressable>
          <TextInput
            style={[styles.input, { backgroundColor: theme.backgroundElement, color: theme.text }]}
            placeholder="Search"
            placeholderTextColor={theme.textSecondary}
            value={query}
            onChangeText={setQuery}
            autoFocus
          />
        </View>

        {query.length === 0 ? (
          <ThemedText type="small" themeColor="textSecondary" style={styles.hint}>
            اكتب اسم محادثة أو كلمة من رسالة للبحث
          </ThemedText>
        ) : (
          <FlatList
            data={[
              { title: 'Chats', data: chatResults },
              { title: 'Messages', data: messageResults },
            ]}
            keyExtractor={(group) => group.title}
            renderItem={({ item: group }) =>
              group.data.length === 0 ? null : (
                <View>
                  <ThemedText type="smallBold" style={styles.sectionTitle}>
                    {group.title}
                  </ThemedText>
                  {group.data.map((item) => (
                    <Pressable
                      key={item.id}
                      style={styles.resultRow}
                      onPress={() =>
                        router.push({ pathname: '/(main)/chat/[id]', params: { id: item.id, name: item.name } })
                      }>
                      <View style={[styles.avatar, { backgroundColor: item.color }]}>
                        <ThemedText style={styles.avatarText}>{getInitials(item.name)}</ThemedText>
                      </View>
                      <View style={styles.resultInfo}>
                        <ThemedText type="smallBold">{item.name}</ThemedText>
                        <ThemedText type="small" themeColor="textSecondary" numberOfLines={1}>
                          {item.lastMessage}
                        </ThemedText>
                      </View>
                    </Pressable>
                  ))}
                </View>
              )
            }
          />
        )}
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1, paddingHorizontal: Spacing.four },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    paddingVertical: Spacing.two,
  },
  cancelButton: { paddingVertical: 8 },
  input: {
    flex: 1,
    borderRadius: 10,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
  },
  hint: { marginTop: Spacing.five, textAlign: 'center' },
  sectionTitle: { marginTop: Spacing.three, marginBottom: Spacing.two },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingVertical: Spacing.two,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: { color: '#FFFFFF', fontWeight: 'bold' },
  resultInfo: { flex: 1 },
});