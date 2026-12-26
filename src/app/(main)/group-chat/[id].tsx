import { router, useLocalSearchParams } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { getInitials, GROUP_MESSAGES, GROUPS } from '@/constants/mock-data';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function GroupChatScreen() {
  const theme = useTheme();
  const { id, name } = useLocalSearchParams<{ id: string; name?: string }>();
  const group = GROUPS[id];
  const [messages, setMessages] = useState(GROUP_MESSAGES[id] ?? []);
  const [text, setText] = useState('');

  const displayName = name ?? group?.name ?? 'Group';

  function handleSend() {
    if (!text.trim()) return;
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        senderName: 'You',
        senderColor: '#229ED9',
        text: text.trim(),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        outgoing: true,
      },
    ]);
    setText('');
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
            onPress={() => router.push({ pathname: '/(main)/group-info', params: { id } })}>
            <View style={[styles.avatar, { backgroundColor: '#64B5F6' }]}>
              <ThemedText style={styles.avatarText}>{getInitials(displayName)}</ThemedText>
            </View>
            <View>
              <ThemedText type="smallBold">{displayName}</ThemedText>
              <ThemedText type="small" themeColor="textSecondary">
                {group?.members.length ?? 0} members
              </ThemedText>
            </View>
          </Pressable>
        </View>

        <View style={styles.dateSeparator}>
          <ThemedText type="small" themeColor="textSecondary" style={[styles.dateBadge, { backgroundColor: theme.backgroundElement }]}>
            Today
          </ThemedText>
        </View>

        <FlatList
          data={messages}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.messagesList}
          renderItem={({ item, index }) => {
            const prev = messages[index - 1];
            const showSenderName = !item.outgoing && (!prev || prev.senderName !== item.senderName);

            return (
              <View
                style={[
                  styles.bubble,
                  item.outgoing
                    ? [styles.outgoingBubble, { backgroundColor: '#229ED9' }]
                    : [styles.incomingBubble, { backgroundColor: theme.backgroundElement }],
                ]}>
                {showSenderName && (
                  <ThemedText type="smallBold" style={[styles.senderName, { color: item.senderColor }]}>
                    {item.senderName}
                  </ThemedText>
                )}
                <ThemedText style={item.outgoing ? styles.outgoingText : undefined}>{item.text}</ThemedText>
                <ThemedText type="small" style={[styles.time, item.outgoing && styles.outgoingTime]}>
                  {item.time}
                </ThemedText>
              </View>
            );
          }}
        />

        <View style={[styles.composer, { borderColor: theme.backgroundSelected }]}>
          <TextInput
            style={[styles.input, { color: theme.text, backgroundColor: theme.backgroundElement }]}
            placeholder="Message"
            placeholderTextColor={theme.textSecondary}
            value={text}
            onChangeText={setText}
            multiline
          />
          <Pressable style={styles.sendButton} onPress={handleSend}>
            <SymbolView name={{ ios: 'paperplane.fill', web: 'send' }} size={20} tintColor="#FFFFFF" />
          </Pressable>
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    gap: Spacing.two,
  },
  backButton: { padding: 4 },
  headerInfo: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two },
  avatar: { width: 38, height: 38, borderRadius: 19, justifyContent: 'center', alignItems: 'center' },
  avatarText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 14 },
  dateSeparator: { alignItems: 'center', marginBottom: Spacing.two },
  dateBadge: { paddingHorizontal: Spacing.three, paddingVertical: 4, borderRadius: 10, overflow: 'hidden' },
  messagesList: { paddingHorizontal: Spacing.three, paddingBottom: Spacing.three },
  bubble: { maxWidth: '78%', borderRadius: 14, paddingHorizontal: Spacing.three, paddingVertical: Spacing.two, marginBottom: Spacing.two },
  incomingBubble: { alignSelf: 'flex-start', borderBottomLeftRadius: 2 },
  outgoingBubble: { alignSelf: 'flex-end', borderBottomRightRadius: 2 },
  senderName: { marginBottom: 2, fontSize: 13 },
  outgoingText: { color: '#FFFFFF' },
  time: { fontSize: 11, alignSelf: 'flex-end', marginTop: 4 },
  outgoingTime: { color: '#E0F2FF' },
  composer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderTopWidth: 1,
    gap: Spacing.two,
  },
  input: { flex: 1, borderRadius: 20, paddingHorizontal: Spacing.three, paddingVertical: Spacing.two, maxHeight: 100 },
  sendButton: { backgroundColor: '#229ED9', width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
});