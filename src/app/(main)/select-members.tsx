import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { CONTACTS, getInitials } from '@/constants/mock-data';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function SelectMembersScreen() {
  const theme = useTheme();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const filtered = useMemo(
    () => CONTACTS.filter((c) => c.name.toLowerCase().includes(query.toLowerCase())),
    [query],
  );

  function toggle(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function handleNext() {
    if (selected.size === 0) return;
    router.push({
      pathname: '/(main)/new-group-details',
      params: { memberIds: Array.from(selected).join(',') },
    });
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <SymbolView name={{ ios: 'chevron.left', web: 'chevron_left' }} size={22} tintColor={theme.text} />
          </Pressable>
          <ThemedText type="smallBold">
            New Group {selected.size > 0 ? `(${selected.size})` : ''}
          </ThemedText>
          <Pressable onPress={handleNext} disabled={selected.size === 0}>
            <ThemedText type="linkPrimary" style={{ opacity: selected.size === 0 ? 0.4 : 1 }}>
              Next
            </ThemedText>
          </Pressable>
        </View>

        <TextInput
          style={[styles.search, { backgroundColor: theme.backgroundElement, color: theme.text }]}
          placeholder="Search contacts"
          placeholderTextColor={theme.textSecondary}
          value={query}
          onChangeText={setQuery}
        />

        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => {
            const isSelected = selected.has(item.id);
            return (
              <Pressable style={styles.row} onPress={() => toggle(item.id)}>
                <View style={[styles.avatar, { backgroundColor: item.color }]}>
                  <ThemedText style={styles.avatarText}>{getInitials(item.name)}</ThemedText>
                </View>
                <ThemedText type="smallBold" style={styles.name}>
                  {item.name}
                </ThemedText>
                <View
                  style={[
                    styles.checkbox,
                    { borderColor: theme.backgroundSelected },
                    isSelected && styles.checkboxSelected,
                  ]}>
                  {isSelected && <SymbolView name={{ ios: 'checkmark', web: 'check' }} size={14} tintColor="#FFFFFF" />}
                </View>
              </Pressable>
            );
          }}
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
  search: {
    borderRadius: 10,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    marginVertical: Spacing.three,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingVertical: Spacing.three,
  },
  avatar: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center' },
  avatarText: { color: '#FFFFFF', fontWeight: 'bold' },
  name: { flex: 1 },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxSelected: {
    backgroundColor: '#229ED9',
    borderColor: '#229ED9',
  },
});