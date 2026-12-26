import { CHATS, getInitials } from '@/constants/mock-data';
import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
export default function ChatListScreen() {
  const theme = useTheme();
  const sortedChats = [...CHATS].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <ThemedText type="title" style={styles.headerTitle}>
            Chats
            
          </ThemedText>
    <View style={styles.headerIcons}>
  <Pressable style={styles.iconButton} onPress={() => router.push('/(main)/settings')}>
    <SymbolView name={{ ios: 'gearshape', web: 'settings' }} size={22} tintColor={theme.text} />
  </Pressable>
  <Pressable style={styles.iconButton} onPress={() => router.push('/(main)/contacts')}>
    <SymbolView name={{ ios: 'person.2', web: 'people' }} size={22} tintColor={theme.text} />
  </Pressable>
  <Pressable style={styles.iconButton} onPress={() => router.push('/(main)/new-message')}>
    <SymbolView name={{ ios: 'square.and.pencil', web: 'edit' }} size={22} tintColor={theme.text} />
  </Pressable>
</View>
        </View>

        <Pressable
          style={[styles.searchBar, { backgroundColor: theme.backgroundElement }]}
          onPress={() => router.push('/(main)/search')}>
          <SymbolView name={{ ios: 'magnifyingglass', web: 'search' }} size={18} tintColor={theme.textSecondary} />
          <ThemedText type="small" themeColor="textSecondary" style={styles.searchPlaceholder}>
            Search
          </ThemedText>
        </Pressable>

        <FlatList
          data={sortedChats}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Pressable
              style={styles.chatRow}
onPress={() => {
  if (item.isChannel) {
    router.push({ pathname: '/(main)/channel-feed/[id]', params: { id: item.id, name: item.name } });
  } else if (item.isGroup) {
    router.push({ pathname: '/(main)/group-chat/[id]', params: { id: item.id, name: item.name } });
  } else {
    router.push({ pathname: '/(main)/chat/[id]', params: { id: item.id, name: item.name } });
  }
}}>        
     <View style={[styles.avatar, { backgroundColor: item.color }]}>
                <ThemedText style={styles.avatarText}>{getInitials(item.name)}</ThemedText>
              </View>

              <View style={styles.chatInfo}>
                <View style={styles.chatTopRow}>
                  <View style={styles.nameRow}>
                    {item.pinned && (
                      <SymbolView
                        name={{ ios: 'pin.fill', web: 'push_pin' }}
                        size={12}
                        tintColor={theme.textSecondary}
                        style={styles.pinIcon}
                      />
                    )}
                    <ThemedText type="smallBold" numberOfLines={1} style={styles.chatName}>
                      {item.name}
                    </ThemedText>
                  </View>
                  <ThemedText type="small" themeColor="textSecondary">
                    {item.time}
                  </ThemedText>
                </View>

                <View style={styles.chatBottomRow}>
                  <ThemedText type="small" themeColor="textSecondary" numberOfLines={1} style={styles.lastMessage}>
                    {item.lastMessage}
                  </ThemedText>

                  <View style={styles.badges}>
                    {item.muted && (
                      <SymbolView
                        name={{ ios: 'speaker.slash.fill', web: 'notifications_off' }}
                        size={14}
                        tintColor={theme.textSecondary}
                        style={styles.mutedIcon}
                      />
                    )}
                    {!!item.unreadCount && (
                      <View style={[styles.unreadBadge, item.muted && { backgroundColor: theme.textSecondary }]}>
                        <ThemedText style={styles.unreadText}>{item.unreadCount}</ThemedText>
                      </View>
                    )}
                  </View>
                </View>
              </View>
            </Pressable>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: Spacing.two,
    paddingBottom: Spacing.three,
  },
  headerTitle: {
    fontSize: 32,
  },
  headerIcons: {
    flexDirection: 'row',
    gap: Spacing.three,
  },
  iconButton: {
    padding: 4,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 10,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    marginBottom: Spacing.three,
    gap: Spacing.two,
  },
  searchPlaceholder: {},
  chatRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.three,
    gap: Spacing.three,
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  chatInfo: {
    flex: 1,
  },
  chatTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: Spacing.two,
  },
  pinIcon: {
    marginRight: 4,
  },
  chatName: {
    flexShrink: 1,
  },
  chatBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  lastMessage: {
    flex: 1,
    marginRight: Spacing.two,
  },
  badges: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  mutedIcon: {},
  unreadBadge: {
    backgroundColor: '#229ED9',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    paddingHorizontal: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  unreadText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
});