import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const SECTIONS = [
  {
    title: 'Account',
    items: [
      { icon: { ios: 'bell.fill', web: 'notifications' }, label: 'Notifications and Sounds' },
      { icon: { ios: 'lock.fill', web: 'lock' }, label: 'Privacy and Security' },
      { icon: { ios: 'paintbrush.fill', web: 'palette' }, label: 'Chat Appearance', route: '/(main)/chat-appearance' },
    ],
  },
  {
    title: 'Support',
    items: [
      { icon: { ios: 'questionmark.circle.fill', web: 'help' }, label: 'Ask a Question' },
      { icon: { ios: 'info.circle.fill', web: 'info' }, label: 'Telegram FAQ' },
    ],
  },
];

export default function SettingsScreen() {
  const theme = useTheme();

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <SymbolView name={{ ios: 'chevron.left', web: 'chevron_left' }} size={22} tintColor={theme.text} />
          </Pressable>
          <ThemedText type="title">Settings</ThemedText>
        </View>

        <View style={styles.profileSection}>
          <View style={[styles.avatar, { backgroundColor: '#229ED9' }]}>
            <ThemedText style={styles.avatarText}>YO</ThemedText>
          </View>
          <ThemedText type="title" style={styles.name}>
            You
          </ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            +970 59 123 4567
          </ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            @you
          </ThemedText>
        </View>

        {SECTIONS.map((section) => (
          <View key={section.title} style={styles.section}>
            <ThemedText type="small" themeColor="textSecondary" style={styles.sectionTitle}>
              {section.title}
            </ThemedText>
            <View style={[styles.sectionCard, { backgroundColor: theme.backgroundElement }]}>
              {section.items.map((item, idx) => (
                <Pressable
                  key={item.label}
                  style={[styles.row, idx < section.items.length - 1 && styles.rowBorder]}
                  onPress={() => item.route && router.push(item.route as any)}>
                  <SymbolView name={item.icon} size={20} tintColor="#229ED9" />
                  <ThemedText type="smallBold" style={styles.rowLabel}>
                    {item.label}
                  </ThemedText>
                  <SymbolView name={{ ios: 'chevron.right', web: 'chevron_right' }} size={14} tintColor={theme.textSecondary} />
                </Pressable>
              ))}
            </View>
          </View>
        ))}
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1, paddingHorizontal: Spacing.four },
  header: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two, paddingVertical: Spacing.two },
  backButton: { padding: 4 },
  profileSection: { alignItems: 'center', marginVertical: Spacing.four },
  avatar: { width: 90, height: 90, borderRadius: 45, justifyContent: 'center', alignItems: 'center', marginBottom: Spacing.three },
  avatarText: { color: '#FFFFFF', fontSize: 28, fontWeight: 'bold' },
  name: { marginBottom: 2 },
  section: { marginBottom: Spacing.four },
  sectionTitle: { marginBottom: Spacing.two },
  sectionCard: { borderRadius: 12, paddingHorizontal: Spacing.three },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingVertical: Spacing.three,
  },
  rowBorder: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: 'rgba(128,128,128,0.3)' },
  rowLabel: { flex: 1 },
});