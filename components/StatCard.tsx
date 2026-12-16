import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '@/constants/theme';

export function StatCard({ value, label, accent = colors.primary }: { value: string; label: string; accent?: string }) {
  return <View style={styles.card}><Text style={[styles.value, { color: accent }]}>{value}</Text><Text style={styles.label}>{label}</Text></View>;
}

const styles = StyleSheet.create({ card: { flex: 1, backgroundColor: colors.surface, borderRadius: 18, padding: spacing.md, minHeight: 86 }, value: { fontSize: 24, fontWeight: '700' }, label: { color: colors.muted, fontSize: 12, marginTop: 6 } });
