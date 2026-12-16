import { StyleSheet, View } from 'react-native';
import { colors } from '@/constants/theme';

export function ProgressBar({ value, accent = false }: { value: number; accent?: boolean }) {
  return <View style={styles.track}><View style={[styles.fill, accent && styles.accent, { width: `${Math.max(0, Math.min(1, value)) * 100}%` }]} /></View>;
}

const styles = StyleSheet.create({ track: { height: 8, backgroundColor: colors.border, borderRadius: 8, overflow: 'hidden' }, fill: { height: '100%', backgroundColor: colors.primary, borderRadius: 8 }, accent:{backgroundColor:colors.accent} });
