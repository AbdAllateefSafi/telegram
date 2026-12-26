import { router } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';

export default function WelcomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedView style={styles.logo}>
          <ThemedText style={styles.plane}>➤</ThemedText>
        </ThemedView>

        <ThemedText type="title" style={styles.title}>
          Telegram
        </ThemedText>

        <ThemedText type="small" themeColor="textSecondary" style={styles.description}>
          The world's fastest messaging app.
          {'\n'}
          It is free, secure and simple.
        </ThemedText>

        <Pressable
          style={styles.button}
          onPress={() => router.push('/phone-number')}>
          <ThemedText style={styles.buttonText}>Start Messaging</ThemedText>
        </Pressable>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.five,
  },
  logo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#229ED9',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.five,
  },
  plane: {
    color: '#FFFFFF',
    fontSize: 65,
    transform: [{ rotate: '-30deg' }],
  },
  title: {
    marginBottom: Spacing.three,
  },
  description: {
    textAlign: 'center',
    lineHeight: 25,
    marginBottom: Spacing.five * 2,
  },
  button: {
    backgroundColor: '#229ED9',
    width: '100%',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
});