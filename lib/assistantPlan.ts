export type PlanPreferences = { wakeTime: string; sleepTime: string; mealPreference: 'Balanced' | 'Vegetarian' | 'High protein'; goal: 'Energy' | 'Strength' | 'Consistency'; minutes: number; activity: string };
export type PlanItem = { time: string; title: string; detail: string; icon: string };

export function generateAssistantPlan(preferences: PlanPreferences): PlanItem[] {
  const movement = preferences.activity === 'Low' ? Math.max(10, preferences.minutes - 5) : preferences.activity === 'High' ? preferences.minutes + 10 : preferences.minutes;
  const workout = preferences.goal === 'Energy' ? 'brisk walk and mobility' : preferences.goal === 'Strength' ? 'steady strength session' : 'gentle full-body session';
  const food = preferences.mealPreference === 'Vegetarian' ? 'a protein-rich vegetarian meal' : preferences.mealPreference === 'High protein' ? 'a high-protein balanced meal' : 'a balanced meal';
  return [
    { time: preferences.wakeTime, title: 'Start gently', detail: 'Drink water and choose one intention for today.', icon: 'water-outline' },
    { time: '10:30', title: 'Check in', detail: 'Take two minutes to stretch and notice your energy.', icon: 'body-outline' },
    { time: '13:00', title: 'Nourish', detail: `Choose ${food}, then take a short walk.`, icon: 'restaurant-outline' },
    { time: '18:00', title: 'Move', detail: `Complete ${movement} minutes: ${workout}.`, icon: 'walk-outline' },
    { time: preferences.sleepTime, title: 'Reset', detail: 'Log your day and prepare one small win for tomorrow.', icon: 'moon-outline' },
  ];
}
