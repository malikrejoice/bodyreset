import { useEffect, useRef, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { Video, ResizeMode, AVPlaybackStatus } from 'expo-av';
import { colors } from '@/constants/theme';
import { useAuth } from '@/providers/AuthProvider';
import { router } from 'expo-router';

export function IntroVideoOverlay() {
  const video = useRef<Video>(null);
  const [visible, setVisible] = useState(true);
  const { session, loading } = useAuth();

  useEffect(() => {
    const timeout = setTimeout(() => setVisible(false), 12000);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (!visible && !loading) router.replace(session ? '/(tabs)' : '/register');
  }, [visible, loading, session]);

  const onStatus = (status: AVPlaybackStatus) => {
    if (status.isLoaded && status.didJustFinish) setVisible(false);
  };

  return (
    <Modal visible={visible} animationType="fade" presentationStyle="fullScreen">
      <View style={styles.container}>
        <Video
          ref={video}
          source={require('@/assets/bodyreset-opening-reveal.mp4')}
          style={styles.video}
          resizeMode={ResizeMode.CONTAIN}
          shouldPlay
          isLooping={false}
          onPlaybackStatusUpdate={onStatus}
        />
        <Pressable accessibilityRole="button" accessibilityLabel="Skip intro" onPress={() => setVisible(false)} style={styles.skip}>
          <Text style={styles.skipText}>Skip</Text>
        </Pressable>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  video: { width: '100%', height: '100%' },
  skip: { position: 'absolute', right: 22, bottom: 42, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.18)' },
  skipText: { color: colors.background, fontWeight: '700', fontSize: 14 },
});
