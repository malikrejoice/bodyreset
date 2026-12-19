import AsyncStorage from '@react-native-async-storage/async-storage';

const HABITS_KEY = 'bodyreset.habits';
const WATER_GOAL_KEY = 'bodyreset.waterGoal';
export async function loadHabits() { try { const raw = await AsyncStorage.getItem(HABITS_KEY); return raw ? JSON.parse(raw) as boolean[] : [false, false, false]; } catch { return [false, false, false]; } }
export async function saveHabits(value: boolean[]) { await AsyncStorage.setItem(HABITS_KEY, JSON.stringify(value)); }
export async function loadWaterGoal() { try { const value = await AsyncStorage.getItem(WATER_GOAL_KEY); return value ? Number(value) : 6; } catch { return 6; } }
export async function saveWaterGoal(value: number) { await AsyncStorage.setItem(WATER_GOAL_KEY, String(value)); }
const WEIGHT_KEY = 'bodyreset.weight';
export async function loadWeight() { try { return (await AsyncStorage.getItem(WEIGHT_KEY)) ?? ''; } catch { return ''; } }
export async function saveWeight(value: string) { await AsyncStorage.setItem(WEIGHT_KEY, value); }
const AGE_KEY = 'bodyreset.age'; const HEIGHT_KEY = 'bodyreset.height'; const ACTIVITY_KEY = 'bodyreset.activity';
export async function loadAge() { try { return (await AsyncStorage.getItem(AGE_KEY)) ?? ''; } catch { return ''; } }
export async function saveAge(value: string) { await AsyncStorage.setItem(AGE_KEY, value); }
export async function loadHeight() { try { return (await AsyncStorage.getItem(HEIGHT_KEY)) ?? ''; } catch { return ''; } }
export async function saveHeight(value: string) { await AsyncStorage.setItem(HEIGHT_KEY, value); }
export async function loadActivity() { try { return (await AsyncStorage.getItem(ACTIVITY_KEY)) ?? 'Moderate'; } catch { return 'Moderate'; } }
export async function saveActivity(value: string) { await AsyncStorage.setItem(ACTIVITY_KEY, value); }
const AVATAR_KEY = 'bodyreset.avatar';
export async function loadAvatar() { try { return (await AsyncStorage.getItem(AVATAR_KEY)) ?? ''; } catch { return ''; } }
export async function saveAvatar(value: string) { if (value) await AsyncStorage.setItem(AVATAR_KEY, value); else await AsyncStorage.removeItem(AVATAR_KEY); }
export async function loadList(key: string, fallback: string[]) { try { const raw = await AsyncStorage.getItem(key); return raw ? JSON.parse(raw) as string[] : fallback; } catch { return fallback; } }
export async function saveList(key: string, value: string[]) { await AsyncStorage.setItem(key, JSON.stringify(value)); }
