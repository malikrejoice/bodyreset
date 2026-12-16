import React, { Component, ErrorInfo, PropsWithChildren } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '@/constants/theme';

type State = { hasError: boolean };

export class AppErrorBoundary extends Component<PropsWithChildren, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State { return { hasError: true }; }
  componentDidCatch(error: Error, info: ErrorInfo) { console.warn('BodyReset runtime error', error, info.componentStack); }

  render() {
    if (!this.state.hasError) return this.props.children;
    return <View style={styles.container}><Text style={styles.eyebrow}>BODYRESET</Text><Text style={styles.title}>Let’s reset the app</Text><Text style={styles.body}>Something unexpected happened. Your saved progress is still protected. Try loading the app again.</Text><Pressable accessibilityRole="button" onPress={() => this.setState({ hasError: false })} style={styles.button}><Text style={styles.buttonText}>Try again</Text></Pressable></View>;
  }
}

const styles = StyleSheet.create({ container:{flex:1,justifyContent:'center',padding:spacing.xl,backgroundColor:colors.background}, eyebrow:{fontSize:12,fontWeight:'700',letterSpacing:2,color:colors.accent}, title:{fontSize:28,fontWeight:'700',color:colors.primary,marginTop:spacing.sm}, body:{fontSize:16,lineHeight:24,color:colors.muted,marginTop:spacing.md}, button:{backgroundColor:colors.primary,borderRadius:14,padding:spacing.md,alignItems:'center',marginTop:spacing.xl}, buttonText:{color:colors.background,fontWeight:'700'} });
