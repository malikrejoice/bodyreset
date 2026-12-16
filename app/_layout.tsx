import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider } from '@/providers/AuthProvider';
import { AppErrorBoundary } from '@/components/AppErrorBoundary';
import { IntroVideoOverlay } from '@/components/IntroVideoOverlay';

export default function RootLayout() {
  return <AppErrorBoundary><AuthProvider><StatusBar style="dark" /><Stack screenOptions={{ headerShown: false }} /><IntroVideoOverlay /></AuthProvider></AppErrorBoundary>;
}
