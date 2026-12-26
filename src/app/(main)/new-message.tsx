import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { CONTACTS, getInitials } from '@/constants/mock-data';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function NewMessageScreen() {
  const theme = useTheme();

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedText type="title" style={styles.title}>
          New Message
        </ThemedText>

        <Pressable style={styles.actionRow} onPress={() => router.push('/(main)/select-members')}>
          <View style={[styles.actionIcon, { backgroundColor: '#64B5F6' }]}>
            <SymbolView name={{ ios: 'person.2.fill', web: 'group' }} size={20} tintColor="#FFFFFF" />
          </View>
          <ThemedText type="smallBold">New Group</ThemedText>
        </Pressable>

        <Pressable style={styles.actionRow} onPress={() => router.push('/(main)/new-channel')}>
          <View style={[styles.actionIcon, { backgroundColor: '#81C784' }]}>
            <SymbolView name={{ ios: 'megaphone.fill', web: 'campaign' }} size={20} tintColor="#FFFFFF" />
          </View>
          <ThemedText type="smallBold">New Channel</ThemedText>
        </Pressable>

        <ThemedText type="small" themeColor="textSecondary" style={styles.sectionLabel}>
          Contacts
        </ThemedText>

        <FlatList
          data={CONTACTS}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Pressable
              style={styles.contactRow}
              onPress={() =>
                router.push({ pathname: '/(main)/chat/[id]', params: { id: item.id, name: item.name } })
              }>
              <View style={[styles.avatar, { backgroundColor: item.color }]}>
                <ThemedText style={styles.avatarText}>{getInitials(item.name)}</ThemedText>
              </View>
              <ThemedText type="smallBold">{item.name}</ThemedText>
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
  title: { marginVertical: Spacing.three },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingVertical: Spacing.three,
  },
  actionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionLabel: { marginTop: Spacing.three, marginBottom: Spacing.two },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingVertical: Spacing.three,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: { color: '#FFFFFF', fontWeight: 'bold' },
});