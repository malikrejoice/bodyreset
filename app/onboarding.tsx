import { router } from 'expo-router';
import { Image, StyleSheet, Text, View } from 'react-native';
import { Button } from '@/components/Button';
import { colors, spacing, typography } from '@/constants/theme';

export default function Onboarding() {
  return <View style={styles.container}><Image source={require('@/assets/bodyreset-logo.png')} accessibilityLabel="BodyReset logo" style={styles.logo} resizeMode="contain" /><Text style={styles.title}>Reset your habits.{"\n"}Rebuild your fitness.</Text><Text style={styles.copy}>A calm, personal space to move, eat and feel better—one day at a time.</Text><Button title="Get started" onPress={() => router.push('/setup')} /><Text style={styles.note}>Your journey stays yours.</Text><Text style={styles.disclaimer}>BodyReset supports general wellness, not medical advice. Start gently, stop if you feel pain, and consult a qualified professional before changing exercise or nutrition.</Text></View>;
}
const styles = StyleSheet.create({ container:{flex:1, backgroundColor:colors.background, padding:spacing.xl, justifyContent:'center'}, logo:{width:'100%',height:150,marginBottom:spacing.lg}, title:{...typography.display, color:colors.ink, marginBottom:spacing.md}, copy:{...typography.body,color:colors.muted,marginBottom:spacing.xl}, note:{...typography.caption,color:colors.muted,textAlign:'center',marginTop:spacing.md}, disclaimer:{fontSize:11,lineHeight:16,color:colors.muted,textAlign:'center',marginTop:spacing.lg} });
