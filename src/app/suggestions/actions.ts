'use server';

import { suggestRideSchedule, type SuggestRideScheduleInput } from '@/ai/flows/suggest-ride-schedule';

export async function getAiSuggestion(input: SuggestRideScheduleInput) {
  try {
    const result = await suggestRideSchedule(input);
    return result;
  } catch (error) {
    console.error('Error getting AI suggestion:', error);
    return { suggestedSchedules: '' };
  }
}
