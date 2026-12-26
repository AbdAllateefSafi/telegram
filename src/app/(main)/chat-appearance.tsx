import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const ACCENT_COLORS = ['#229ED9', '#E57373', '#81C784', '#9575CD', '#FFB74D', '#F06292'];
const TEXT_SIZES = [
  { label: 'Small', value: 14 },
  { label: 'Medium', value: 16 },
  { label: 'Large', value: 19 },
];

export default function ChatAppearanceScreen() {
  const theme = useTheme();
  const [isDark, setIsDark] = useState(false);
  const [accent, setAccent] = useState(ACCENT_COLORS[0]);
  const [textSize, setTextSize] = useState(TEXT_SIZES[1].value);

  const previewBg = isDark ? '#1C1C1E' : '#FFFFFF';
  const previewText = isDark ? '#FFFFFF' : '#000000';
  const previewSecondary = isDark ? '#8E8E93' : '#60646C';

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <SymbolView name={{ ios: 'chevron.left', web: 'chevron_left' }} size={22} tintColor={theme.text} />
          </Pressable>
          <ThemedText type="title">Chat Appearance</ThemedText>
        </View>

        {/* Preview */}
        <View style={[styles.previewContainer, { backgroundColor: previewBg }]}>
          <View style={[styles.previewBubbleIncoming, { backgroundColor: isDark ? '#2C2C2E' : '#F0F0F3' }]}>
            <ThemedText style={{ color: previewText, fontSize: textSize }}>هاي! شو الأخبار؟</ThemedText>
          </View>
          <View style={[styles.previewBubbleOutgoing, { backgroundColor: accent }]}>
            <ThemedText style={{ color: '#FFFFFF', fontSize: textSize }}>تمام الحمدلله، وانت؟ 😊</ThemedText>
          </View>
        </View>

        <ThemedText type="small" themeColor="textSecondary" style={styles.sectionLabel}>
          Theme
        </ThemedText>
        <View style={styles.themeRow}>
          <Pressable
            style={[styles.themeOption, !isDark && styles.themeOptionSelected, { backgroundColor: '#FFFFFF' }]}
            onPress={() => setIsDark(false)}>
            <ThemedText style={{ color: '#000000' }}>Light</ThemedText>
          </Pressable>
          <Pressable
            style={[styles.themeOption, isDark && styles.themeOptionSelected, { backgroundColor: '#1C1C1E' }]}
            onPress={() => setIsDark(true)}>
            <ThemedText style={{ color: '#FFFFFF' }}>Dark</ThemedText>
          </Pressable>
        </View>

        <ThemedText type="small" themeColor="textSecondary" style={styles.sectionLabel}>
          Accent Color
        </ThemedText>
        <View style={styles.colorRow}>
          {ACCENT_COLORS.map((color) => (
            <Pressable
              key={color}
              style={[styles.colorSwatch, { backgroundColor: color }, accent === color && styles.colorSwatchSelected]}
              onPress={() => setAccent(color)}>
              {accent === color && <SymbolView name={{ ios: 'checkmark', web: 'check' }} size={16} tintColor="#FFFFFF" />}
            </Pressable>
          ))}
        </View>

        <ThemedText type="small" themeColor="textSecondary" style={styles.sectionLabel}>
          Text Size
        </ThemedText>
        <View style={styles.sizeRow}>
          {TEXT_SIZES.map((size) => (
            <Pressable
              key={size.label}
              style={[
                styles.sizeOption,
                { backgroundColor: theme.backgroundElement },
                textSize === size.value && { backgroundColor: accent },
              ]}
              onPress={() => setTextSize(size.value)}>
              <ThemedText
                type="smallBold"
                style={textSize === size.value ? styles.sizeLabelSelected : undefined}>
                {size.label}
              </ThemedText>
            </Pressable>
          ))}
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1, paddingHorizontal: Spacing.four },
  header: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two, paddingVertical: Spacing.two },
  backButton: { padding: 4 },
  previewContainer: {
    borderRadius: 14,
    padding: Spacing.three,
    marginVertical: Spacing.four,
    gap: Spacing.two,
  },
  previewBubbleIncoming: {
    alignSelf: 'flex-start',
    borderRadius: 14,
    borderBottomLeftRadius: 2,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    maxWidth: '75%',
  },
  previewBubbleOutgoing: {
    alignSelf: 'flex-end',
    borderRadius: 14,
    borderBottomRightRadius: 2,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    maxWidth: '75%',
  },
  sectionLabel: { marginBottom: Spacing.two, marginTop: Spacing.two },
  themeRow: { flexDirection: 'row', gap: Spacing.three, marginBottom: Spacing.two },
  themeOption: {
    flex: 1,
    borderRadius: 10,
    paddingVertical: Spacing.four,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  themeOptionSelected: { borderColor: '#229ED9' },
  colorRow: { flexDirection: 'row', gap: Spacing.three, marginBottom: Spacing.two },
  colorSwatch: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  colorSwatchSelected: { borderWidth: 2, borderColor: '#FFFFFF' },
  sizeRow: { flexDirection: 'row', gap: Spacing.three },
  sizeOption: { flex: 1, borderRadius: 10, paddingVertical: Spacing.three, alignItems: 'center' },
  sizeLabelSelected: { color: '#FFFFFF' },
});