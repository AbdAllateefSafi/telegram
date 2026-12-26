import { Stack } from 'expo-router';

export default function MainLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="chat-list" />
      <Stack.Screen name="chat/[id]" />
      <Stack.Screen name="group-chat/[id]" />
      <Stack.Screen name="group-info" />
      <Stack.Screen name="channel-feed/[id]" />
      <Stack.Screen name="channel-info" />
      <Stack.Screen name="search" />
      <Stack.Screen name="contacts" />
      <Stack.Screen name="new-message" />
      <Stack.Screen name="contact-profile" />
      <Stack.Screen name="shared-media" />
      <Stack.Screen name="media-viewer/[index]" />
      <Stack.Screen name="select-members" />
      <Stack.Screen name="new-group-details" />
      <Stack.Screen name="new-channel" />
      <Stack.Screen name="settings" />
      <Stack.Screen name="chat-appearance" />
    </Stack>
  );
}