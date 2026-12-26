import { router, useLocalSearchParams } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { getInitials } from '@/constants/mock-data';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Message = {
  id: string;
  text: string;
  outgoing: boolean;
  time: string;
  read?: boolean;
};

const INITIAL_MESSAGES: Message[] = [
  { id: '1', text: 'هاي! كيفك؟', outgoing: false, time: '2:40 PM' },
  { id: '2', text: 'تمام الحمدلله، وانت؟', outgoing: true, time: '2:41 PM', read: true },
  { id: '3', text: 'شو الأخبار؟ خلصنا المشروع؟', outgoing: false, time: '2:48 PM' },
];

export default function PrivateChatScreen() {
  const theme = useTheme();
  const { id, name } = useLocalSearchParams<{ id: string; name?: string }>();
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [text, setText] = useState('');

  const displayName = name ?? 'Contact';

  function handleSend() {
    if (!text.trim()) return;
    const newMessage: Message = {
      id: Date.now().toString(),
      text: text.trim(),
      outgoing: true,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages((prev) => [...prev, newMessage]);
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
            onPress={() => router.push({ pathname: '/(main)/contact-profile', params: { id, name: displayName } })}>
            <View style={[styles.avatar, { backgroundColor: '#64B5F6' }]}>
              <ThemedText style={styles.avatarText}>{getInitials(displayName)}</ThemedText>
            </View>
            <View>
              <ThemedText type="smallBold">{displayName}</ThemedText>
              <ThemedText type="small" themeColor="textSecondary">
                last seen recently
              </ThemedText>
            </View>
          </Pressable>
        </View>

        <FlatList
          data={messages}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.messagesList}
          renderItem={({ item }) => (
            <View
              style={[
                styles.bubble,
                item.outgoing
                  ? [styles.outgoingBubble, { backgroundColor: '#229ED9' }]
                  : [styles.incomingBubble, { backgroundColor: theme.backgroundElement }],
              ]}>
              <ThemedText style={item.outgoing ? styles.outgoingText : undefined}>{item.text}</ThemedText>
              <View style={styles.bubbleFooter}>
                <ThemedText
                  type="small"
                  style={[styles.time, item.outgoing && styles.outgoingTime]}>
                  {item.time}
                </ThemedText>
                {item.outgoing && (
                  <SymbolView
                    name={{ ios: item.read ? 'checkmark.circle.fill' : 'checkmark', web: 'done' }}
                    size={12}
                    tintColor="#FFFFFF"
                  />
                )}
              </View>
            </View>
          )}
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
  headerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 14 },
  messagesList: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
    gap: Spacing.two,
  },
  bubble: {
    maxWidth: '75%',
    borderRadius: 14,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    marginBottom: Spacing.two,
  },
  incomingBubble: {
    alignSelf: 'flex-start',
    borderBottomLeftRadius: 2,
  },
  outgoingBubble: {
    alignSelf: 'flex-end',
    borderBottomRightRadius: 2,
  },
  outgoingText: { color: '#FFFFFF' },
  bubbleFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  time: { fontSize: 11 },
  outgoingTime: { color: '#E0F2FF' },
  composer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderTopWidth: 1,
    gap: Spacing.two,
  },
  input: {
    flex: 1,
    borderRadius: 20,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    maxHeight: 100,
  },
  sendButton: {
    backgroundColor: '#229ED9',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
});