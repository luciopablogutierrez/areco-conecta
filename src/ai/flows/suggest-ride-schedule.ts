'use server';

/**
 * @fileOverview A ride schedule suggestion AI agent.
 *
 * - suggestRideSchedule - A function that suggests ride schedules based on user history and service availability.
 * - SuggestRideScheduleInput - The input type for the suggestRideSchedule function.
 * - SuggestRideScheduleOutput - The return type for the suggestRideSchedule function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestRideScheduleInputSchema = z.object({
  userHistory: z
    .string()
    .describe('The user travel history, including past routes and times.'),
  serviceAvailability: z
    .string()
    .describe('The service availability, including available routes and times.'),
});
export type SuggestRideScheduleInput = z.infer<typeof SuggestRideScheduleInputSchema>;

const SuggestRideScheduleOutputSchema = z.object({
  suggestedSchedules: z
    .string()
    .describe('The suggested ride schedules based on user history and service availability.'),
});
export type SuggestRideScheduleOutput = z.infer<typeof SuggestRideScheduleOutputSchema>;

export async function suggestRideSchedule(
  input: SuggestRideScheduleInput
): Promise<SuggestRideScheduleOutput> {
  return suggestRideScheduleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestRideSchedulePrompt',
  input: {schema: SuggestRideScheduleInputSchema},
  output: {schema: SuggestRideScheduleOutputSchema},
  prompt: `You are a ride scheduling assistant. You will use the user's travel history and service availability to suggest optimal ride schedules.

User History: {{{userHistory}}}
Service Availability: {{{serviceAvailability}}}

Suggest ride schedules:`,
});

const suggestRideScheduleFlow = ai.defineFlow(
  {
    name: 'suggestRideScheduleFlow',
    inputSchema: SuggestRideScheduleInputSchema,
    outputSchema: SuggestRideScheduleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
