import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="explore" />
      <Stack.Screen name="phone-number" />
      <Stack.Screen name="verification" />
      <Stack.Screen name="(main)" />
    </Stack>
  );
}