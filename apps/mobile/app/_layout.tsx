import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#fdfaf5' },
        headerTintColor: '#1a2552',
        contentStyle: { backgroundColor: '#fdfaf5' },
      }}
    />
  );
}
