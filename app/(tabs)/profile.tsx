import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Screen } from '@/components/Screen';
import { colors, spacing } from '@/constants/theme';
import { deleteUserLogs, exportUserLogs } from '@/lib/bodyreset';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/providers/AuthProvider';
import { useEffect, useState } from 'react';
import { loadActivity, loadAge, loadAvatar, loadHeight, loadWaterGoal, loadWeight, saveActivity, saveAge, saveAvatar, saveHeight, saveWaterGoal, saveWeight } from '@/lib/localStore';
import { Alert, Pressable, Share, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { Avatar } from '@/components/Avatar';
import * as ImagePicker from 'expo-image-picker';
import { disableDailyReminder, enableDailyReminder, loadReminderHour } from '@/lib/reminders';

export default function Profile() {
  const { session } = useAuth();
  const [name, setName] = useState('');
  const [goal, setGoal] = useState('Feel stronger and more energetic');
  const [saved, setSaved] = useState(false);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [reminders, setReminders] = useState(false); const [reminderHour, setReminderHour] = useState(9);
  const [waterGoal, setWaterGoal] = useState(6);
  const [weight, setWeight] = useState('');
  const [age, setAge] = useState(''); const [height, setHeight] = useState(''); const [activity, setActivity] = useState('Moderate');
  const [avatar, setAvatar] = useState('');
  useEffect(() => { loadWaterGoal().then(setWaterGoal); loadWeight().then(setWeight); const load = async () => { if (!supabase) return; setLoading(true); const { data: auth, error: authError } = await supabase.auth.getUser(); if (authError) setStatus('Could not check account connection.'); else if (auth.user) { const { data, error } = await supabase.from('profiles').select('display_name, goal').eq('id', auth.user.id).maybeSingle(); if (error) setStatus('Could not load your profile.'); else if (data) { setName(data.display_name ?? ''); setGoal(data.goal ?? ''); } } setLoading(false); }; load(); }, []);

  useEffect(() => { loadAge().then(setAge); loadHeight().then(setHeight); loadActivity().then(setActivity); loadAvatar().then(setAvatar); }, []);
  const chooseAvatar = async () => { const permission = await ImagePicker.requestMediaLibraryPermissionsAsync(); if (!permission.granted) { setStatus('Please allow photo access to choose an avatar.'); return; } const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsEditing: true, aspect: [1, 1], quality: 0.8 }); if (!result.canceled) { const uri = result.assets[0]?.uri ?? ''; setAvatar(uri); await saveAvatar(uri); setStatus('Profile photo saved on this device.'); } };
  const removeAvatar = async () => { setAvatar(''); await saveAvatar(''); setStatus('Profile photo removed.'); };
  useEffect(() => { loadReminderHour().then(setReminderHour); }, []);
  const save = async () => {
    if (!name.trim()) { setStatus('Please enter your name.'); return; }
    if (!goal.trim()) { setStatus('Please enter your main goal.'); return; }
    if (supabase) {
      setLoading(true); setStatus('Saving…');
      const { data: auth } = await supabase.auth.getUser();
      if (auth.user) {
        const { error } = await supabase.from('profiles').upsert({ id: auth.user.id, display_name: name, goal, units: 'metric' });
        if (error) { setStatus('Could not save your profile. Please try again.'); setLoading(false); return; }
      }
    }
    setSaved(true); setStatus('Saved for this account.'); setLoading(false);
  };
  const signOut = () => Alert.alert('Sign out?', 'Your saved cloud data will remain in your account.', [{ text: 'Cancel', style: 'cancel' }, { text: 'Sign out', style: 'destructive', onPress: async () => { if (supabase) await supabase.auth.signOut(); setStatus('Signed out.'); router.replace('/register'); } }]);
  const exportData = async () => { setStatus('Preparing your export…'); const { data, error } = await exportUserLogs(); if (error) { setStatus('Could not export your data.'); return; } await Share.share({ title: 'BodyReset data export', message: JSON.stringify({ exported_at: new Date().toISOString(), profile: { name, goal }, daily_logs: data }, null, 2) }); setStatus('Export ready to share.'); };
  const deleteData = () => Alert.alert('Delete daily progress?', 'This permanently deletes your cloud daily logs. Your profile remains.', [{ text: 'Cancel', style: 'cancel' }, { text: 'Delete logs', style: 'destructive', onPress: async () => { setStatus('Deleting…'); const { error } = await deleteUserLogs(); setStatus(error ? 'Could not delete your logs.' : 'Daily progress deleted.'); } }]);
  return <Screen eyebrow="YOU" title="Profile"><Avatar name={name} uri={avatar} /><View style={{flexDirection:'row',gap:16,marginBottom:16}}><Pressable onPress={chooseAvatar}><Text style={styles.signOut}>Choose photo</Text></Pressable>{avatar?<Pressable onPress={removeAvatar}><Text style={styles.deleteText}>Remove</Text></Pressable>:null}</View>
    <Card><Text style={styles.cardTitle}>Make BodyReset yours</Text><Text style={styles.helper}>Set up a few basics. You can change these anytime.</Text>
      <Text style={styles.label}>Your name</Text><TextInput accessibilityLabel="Your name" value={name} onChangeText={(value) => { setName(value); setSaved(false); }} placeholder="What should we call you?" placeholderTextColor={colors.muted} style={styles.input} />
      <Text style={styles.label}>Your main goal</Text><TextInput accessibilityLabel="Your main goal" value={goal} onChangeText={(value) => { setGoal(value); setSaved(false); }} placeholder="What matters most right now?" placeholderTextColor={colors.muted} style={styles.input} />
      <Button title={loading ? 'Please wait…' : saved ? 'Profile saved' : 'Save profile'} onPress={save} />{status ? <Text style={styles.status}>{status}</Text> : null}
    </Card>
    <Text style={styles.sectionTitle}>Body progress</Text><Card><Text style={styles.label}>Current weight (kg)</Text><TextInput accessibilityLabel="Current weight in kilograms" value={weight} onChangeText={setWeight} onBlur={()=>saveWeight(weight)} placeholder="e.g. 72.5" placeholderTextColor={colors.muted} keyboardType="decimal-pad" style={styles.input}/><Text style={styles.helper}>Stored privately on this device for now.</Text></Card>
    <Text style={styles.sectionTitle}>Personal details</Text><Card><Text style={styles.helper}>Age, height, and activity level for future personalization.</Text><Pressable onPress={() => router.push('/profile-details')} style={styles.dataButton}><Text style={styles.dataButtonText}>Edit personal details</Text></Pressable></Card>
    <Text style={styles.sectionTitle}>Preferences</Text>
    <Card><Preference label="Units" value="Metric (kg, km)" /><View style={styles.divider} /><Pressable onPress={async()=>{const next=!reminders;if(next){const result=await enableDailyReminder(reminderHour);if(!result.enabled){setStatus('Please allow notifications to enable reminders.');return;}}else await disableDailyReminder();setReminders(next);setStatus(next?`Daily ${reminderHour}:00 reminder enabled.`:'Reminders turned off.');}}><Preference label="Reminders" value={reminders ? `Daily at ${reminderHour}:00` : 'Off'} muted={!reminders} /></Pressable><View style={styles.divider} /><Pressable onPress={async()=>{const next=reminderHour>=20?8:reminderHour+2;setReminderHour(next);if(reminders)await enableDailyReminder(next);setStatus(`Reminder time set to ${next}:00.`);}}><Preference label="Reminder time" value={`${reminderHour}:00`} /></Pressable><View style={styles.divider} /><Pressable onPress={async()=>{const next=waterGoal>=10?4:waterGoal+2;setWaterGoal(next);await saveWaterGoal(next);}}><Preference label="Water goal" value={`${waterGoal} glasses`} /></Pressable></Card>
    <Card><Text style={styles.accountTitle}>{session ? 'Cloud account connected' : 'Local mode'}</Text><Text style={styles.helper}>{session?.user.email ?? 'Create an account to sync your profile and daily progress securely.'}</Text>{session ? <Pressable onPress={signOut}><Text style={styles.signOut}>Sign out</Text></Pressable> : <Pressable onPress={() => router.push('/register')} style={styles.accountButton}><Text style={styles.accountButtonText}>Create account / Sign in</Text></Pressable>}</Card>
    <Text style={styles.sectionTitle}>Your data</Text><Card><Text style={styles.helper}>Export your activity or remove daily progress from Supabase.</Text><Pressable onPress={exportData} style={styles.dataButton}><Text style={styles.dataButtonText}>Export my data</Text></Pressable><Pressable onPress={deleteData} style={styles.deleteButton}><Text style={styles.deleteText}>Delete daily progress</Text></Pressable></Card>
    <Text style={styles.privacy}>When you create an account, your profile syncs securely to Supabase. Without an account, it stays local to this session.</Text>
  </Screen>;
}

function Preference({ label, value, muted = false }: { label: string; value: string; muted?: boolean }) { return <View style={styles.preference}><Text style={styles.preferenceLabel}>{label}</Text><Text style={[styles.preferenceValue, muted && styles.muted]}>{value}</Text></View>; }

const styles = StyleSheet.create({ cardTitle:{fontSize:19,fontWeight:'700',color:colors.ink}, helper:{color:colors.muted,lineHeight:21,marginTop:6,marginBottom:spacing.md}, label:{fontSize:12,fontWeight:'700',color:colors.ink,marginTop:spacing.md,marginBottom:6}, input:{borderWidth:1,borderColor:colors.border,borderRadius:12,padding:13,color:colors.ink,fontSize:15,backgroundColor:colors.background}, status:{fontSize:12,color:colors.primary,marginTop:spacing.sm}, accountTitle:{fontSize:16,fontWeight:'700',color:colors.ink}, accountButton:{backgroundColor:colors.primary,borderRadius:12,padding:13,alignItems:'center'}, accountButtonText:{color:colors.background,fontWeight:'700'}, signOut:{fontSize:14,fontWeight:'700',color:colors.accent}, sectionTitle:{fontSize:18,fontWeight:'700',color:colors.ink,marginBottom:spacing.md}, dataButton:{backgroundColor:colors.primary,borderRadius:12,padding:13,alignItems:'center'}, dataButtonText:{color:colors.background,fontWeight:'700'}, deleteButton:{padding:13,alignItems:'center',marginTop:8}, deleteText:{color:colors.accent,fontWeight:'700'}, preference:{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}, preferenceLabel:{fontSize:15,color:colors.ink}, preferenceValue:{fontSize:13,color:colors.primary}, muted:{color:colors.muted}, divider:{height:1,backgroundColor:colors.border,marginVertical:spacing.md}, privacy:{fontSize:12,color:colors.muted,lineHeight:18,textAlign:'center',paddingHorizontal:spacing.md} });
