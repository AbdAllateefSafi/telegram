import { router, useLocalSearchParams } from 'expo-router';
import { useRef, useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const DEMO_CODE = '12345';
const CODE_LENGTH = DEMO_CODE.length;

export default function VerificationScreen() {
  const theme = useTheme();
  const { phone } = useLocalSearchParams<{ phone?: string }>();
  const [digits, setDigits] = useState<string[]>(Array(CODE_LENGTH).fill(''));
  const [error, setError] = useState(false);
const inputsRef = useRef<Array<any>>([]);
  function handleChangeDigit(text: string, index: number) {
    const clean = text.replace(/[^0-9]/g, '');
    if (!clean) {
      const next = [...digits];
      next[index] = '';
      setDigits(next);
      return;
    }

    const next = [...digits];
    next[index] = clean[clean.length - 1];
    setDigits(next);
    setError(false);

    if (index < CODE_LENGTH - 1) {
      inputsRef.current[index + 1]?.focus();
    } else {
      const code = next.join('');
      if (code.length === CODE_LENGTH) {
        verifyCode(code);
      }
    }
  }

  function handleKeyPress(e: any, index: number) {
    if (e.nativeEvent.key === 'Backspace' && !digits[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
      
    }
  }

  function verifyCode(code: string) {
    if (code === DEMO_CODE) {
      router.replace('/(main)/chat-list');
    } else {
      setError(true);
    }
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedText type="title" style={styles.title}>
          Enter Code
        </ThemedText>
        <ThemedText type="small" themeColor="textSecondary" style={styles.subtitle}>
          We sent a code to {phone}
        </ThemedText>

        <Pressable onPress={() => router.back()}>
          <ThemedText type="linkPrimary" style={styles.editLink}>
            Wrong number? Edit
          </ThemedText>
        </Pressable>

        <View style={styles.codeRow}>
          {digits.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => {
                inputsRef.current[index] = ref;
              }}
              style={[
                styles.codeBox,
                {
                  color: theme.text,
                  backgroundColor: theme.backgroundElement,
                  borderColor: error ? '#E53935' : theme.backgroundSelected,
                },
              ]}
              keyboardType="number-pad"
              maxLength={1}
              value={digit}
              onChangeText={(text) => handleChangeDigit(text, index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
            />
          ))}
        </View>

        {error && (
          <ThemedText type="small" style={styles.errorText}>
            Incorrect code. Try {DEMO_CODE} for this demo.
          </ThemedText>
        )}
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
    paddingHorizontal: Spacing.five,
    paddingTop: Spacing.five * 2,
  },
  title: {
    marginBottom: Spacing.two,
  },
  subtitle: {
    marginBottom: Spacing.three,
  },
  editLink: {
    marginBottom: Spacing.five,
  },
  codeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  codeBox: {
    width: 52,
    height: 60,
    borderWidth: 2,
    borderRadius: 10,
    textAlign: 'center',
    fontSize: 24,
    fontWeight: 'bold',
  },
  errorText: {
    color: '#E53935',
    marginTop: Spacing.three,
  },
});