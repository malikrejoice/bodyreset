import { supabase } from './supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type DailyLog = { log_date?: string; water_glasses?: number; movement_minutes?: number; meals_completed?: number };
const QUEUE_KEY = 'bodyreset.dailyLogQueue';

export async function getQueuedLogCount() {
  try { const raw = await AsyncStorage.getItem(QUEUE_KEY); return raw ? (JSON.parse(raw) as DailyLog[]).length : 0; } catch { return 0; }
}

async function queueLog(values: DailyLog) {
  try {
    const raw = await AsyncStorage.getItem(QUEUE_KEY);
    const queue = raw ? JSON.parse(raw) as DailyLog[] : [];
    const date = values.log_date ?? new Date().toISOString().slice(0, 10);
    const next = [...queue.filter(item => item.log_date !== date), { ...values, log_date: date }];
    await AsyncStorage.setItem(QUEUE_KEY, JSON.stringify(next));
  } catch { /* local persistence is best effort */ }
}

export async function syncQueuedLogs() {
  if (!supabase) return { synced: 0 };
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return { synced: 0 };
  let queue: DailyLog[] = [];
  try { const raw = await AsyncStorage.getItem(QUEUE_KEY); queue = raw ? JSON.parse(raw) as DailyLog[] : []; } catch { return { synced: 0 }; }
  let synced = 0;
  const remaining: DailyLog[] = [];
  for (const item of queue) {
    const { error } = await supabase.from('daily_logs').upsert({ user_id: auth.user.id, log_date: item.log_date ?? new Date().toISOString().slice(0, 10), ...item });
    if (error) remaining.push(item); else synced += 1;
  }
  await AsyncStorage.setItem(QUEUE_KEY, JSON.stringify(remaining));
  return { synced };
}

export async function saveDailyLog(values: DailyLog) {
  if (!supabase) { await queueLog(values); return { error: null, synced: false }; }
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) { await queueLog(values); return { error: null, synced: false }; }
  const { error } = await supabase.from('daily_logs').upsert({ user_id: auth.user.id, log_date: values.log_date ?? new Date().toISOString().slice(0, 10), ...values });
  if (error) await queueLog(values);
  return { error, synced: !error };
}

export async function getDailyLog(date = new Date().toISOString().slice(0, 10)) {
  if (!supabase) return { data: null, error: null };
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return { data: null, error: null };
  return supabase.from('daily_logs').select('*').eq('user_id', auth.user.id).eq('log_date', date).maybeSingle();
}

export async function getWeeklyLogs(days = 7) {
  if (!supabase) return { data: [], error: null };
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return { data: [], error: null };
  const start = new Date(); start.setDate(start.getDate() - (days - 1));
  return supabase.from('daily_logs').select('log_date, water_glasses, movement_minutes, meals_completed').eq('user_id', auth.user.id).gte('log_date', start.toISOString().slice(0, 10)).order('log_date');
}

export async function getMovementStreak() {
  const result = await getWeeklyLogs(90);
  if (result.error || !result.data) return 0;
  const active = new Set(result.data.filter(item => (item.movement_minutes ?? 0) > 0).map(item => item.log_date));
  let streak = 0;
  const date = new Date();
  while (active.has(date.toISOString().slice(0, 10))) { streak += 1; date.setDate(date.getDate() - 1); }
  return streak;
}

export async function exportUserLogs() {
  if (!supabase) return { data: [], error: null };
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return { data: [], error: null };
  return supabase.from('daily_logs').select('log_date, water_glasses, movement_minutes, meals_completed').eq('user_id', auth.user.id).order('log_date');
}

export async function deleteUserLogs() {
  if (!supabase) { await AsyncStorage.removeItem(QUEUE_KEY); return { error: null }; }
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) { await AsyncStorage.removeItem(QUEUE_KEY); return { error: null }; }
  const { error } = await supabase.from('daily_logs').delete().eq('user_id', auth.user.id);
  if (!error) await AsyncStorage.removeItem(QUEUE_KEY);
  return { error };
}
