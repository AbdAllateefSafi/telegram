import { router } from 'expo-router';
import { useState } from 'react';
import {
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Country = {
  code: string; // ISO code, e.g. "PS"
  name: string;
  dialCode: string; // e.g. "+970"
  flag: string; // emoji flag
};

const COUNTRIES: Country[] = [
  { code: 'PS', name: 'Palestine', dialCode: '+970', flag: '🇵🇸' },
  { code: 'JO', name: 'Jordan', dialCode: '+962', flag: '🇯🇴' },
  { code: 'EG', name: 'Egypt', dialCode: '+20', flag: '🇪🇬' },
  { code: 'SA', name: 'Saudi Arabia', dialCode: '+966', flag: '🇸🇦' },
  { code: 'AE', name: 'United Arab Emirates', dialCode: '+971', flag: '🇦🇪' },
  { code: 'US', name: 'United States', dialCode: '+1', flag: '🇺🇸' },
  { code: 'GB', name: 'United Kingdom', dialCode: '+44', flag: '🇬🇧' },
  { code: 'TR', name: 'Turkey', dialCode: '+90', flag: '🇹🇷' },
  { code: 'DE', name: 'Germany', dialCode: '+49', flag: '🇩🇪' },
  { code: 'FR', name: 'France', dialCode: '+33', flag: '🇫🇷' },
];

export default function PhoneNumberScreen() {
  const theme = useTheme();
  const [selectedCountry, setSelectedCountry] = useState<Country>(COUNTRIES[0]);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [pickerVisible, setPickerVisible] = useState(false);

  const canContinue = phoneNumber.trim().length >= 7;

  function handleContinue() {
    if (!canContinue) return;
    router.push({
      pathname: '/verification',
      params: {
        phone: `${selectedCountry.dialCode}${phoneNumber.trim()}`,
      },
    });
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedText type="title" style={styles.title}>
          Your Phone
        </ThemedText>
        <ThemedText type="small" themeColor="textSecondary" style={styles.subtitle}>
          Please confirm your country code and enter your phone number.
        </ThemedText>

        <Pressable
          style={[styles.row, styles.countryRow, { borderColor: theme.backgroundSelected }]}
          onPress={() => setPickerVisible(true)}>
          <ThemedText style={styles.flag}>{selectedCountry.flag}</ThemedText>
          <ThemedText style={styles.countryName}>{selectedCountry.name}</ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            ▾
          </ThemedText>
        </Pressable>

        <View style={[styles.row, styles.phoneRow, { borderColor: theme.backgroundSelected }]}>
          <ThemedText style={styles.dialCode}>{selectedCountry.dialCode}</ThemedText>
          <TextInput
            style={[styles.input, { color: theme.text }]}
            placeholder="Phone number"
            placeholderTextColor={theme.textSecondary}
            keyboardType="phone-pad"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
          />
        </View>

        <Pressable
          style={[styles.button, !canContinue && styles.buttonDisabled]}
          disabled={!canContinue}
          onPress={handleContinue}>
          <ThemedText style={styles.buttonText}>Continue</ThemedText>
        </Pressable>
      </SafeAreaView>

      <Modal visible={pickerVisible} animationType="slide" onRequestClose={() => setPickerVisible(false)}>
        <ThemedView style={styles.modalContainer}>
          <SafeAreaView style={styles.modalSafeArea}>
            <ThemedText type="title" style={styles.modalTitle}>
              Select Country
            </ThemedText>
            <FlatList
              data={COUNTRIES}
              keyExtractor={(item) => item.code}
              renderItem={({ item }) => (
                <Pressable
                  style={styles.countryItem}
                  onPress={() => {
                    setSelectedCountry(item);
                    setPickerVisible(false);
                  }}>
                  <ThemedText style={styles.flag}>{item.flag}</ThemedText>
                  <ThemedText style={styles.countryItemName}>{item.name}</ThemedText>
                  <ThemedText type="small" themeColor="textSecondary">
                    {item.dialCode}
                  </ThemedText>
                </Pressable>
              )}
            />
            <Pressable style={styles.closeButton} onPress={() => setPickerVisible(false)}>
              <ThemedText type="linkPrimary">Close</ThemedText>
            </Pressable>
          </SafeAreaView>
        </ThemedView>
      </Modal>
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
    marginBottom: Spacing.five,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    paddingVertical: Spacing.three,
  },
  countryRow: {
    marginBottom: Spacing.three,
  },
  flag: {
    fontSize: 22,
    marginRight: Spacing.two,
  },
  countryName: {
    flex: 1,
  },
  phoneRow: {
    marginBottom: Spacing.five * 2,
  },
  dialCode: {
    marginRight: Spacing.two,
    fontWeight: 'bold',
  },
  input: {
    flex: 1,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#229ED9',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
  modalContainer: {
    flex: 1,
  },
  modalSafeArea: {
    flex: 1,
    paddingHorizontal: Spacing.five,
    paddingTop: Spacing.five,
  },
  modalTitle: {
    marginBottom: Spacing.three,
  },
  countryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.three,
  },
  countryItemName: {
    flex: 1,
  },
  closeButton: {
    alignItems: 'center',
    paddingVertical: Spacing.three,
  },
});