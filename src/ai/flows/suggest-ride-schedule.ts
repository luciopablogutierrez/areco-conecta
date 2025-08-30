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
    .describe('The suggested ride schedules based on user history and service availability, formatted as a bulleted list.'),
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
  prompt: `Eres un asistente de programación de viajes inteligente para "Areco Conecta". Tu objetivo es analizar el historial de viajes de un usuario y la disponibilidad del servicio para proponer horarios de viaje optimizados.

Analiza el siguiente historial de usuario y la disponibilidad de servicio. Luego, genera una lista de sugerencias claras y concisas en formato de viñetas (markdown).

Cada sugerencia debe ser práctica y fácil de entender. Por ejemplo, si un usuario viaja a Vagues los lunes a las 7:30 AM, y hay un servicio a las 7:00 AM, podrías sugerirle tomar ese servicio para llegar con antelación. Si un servicio a demanda está disponible, menciónalo como una alternativa flexible.

Historial del Usuario:
{{{userHistory}}}

Disponibilidad del Servicio:
{{{serviceAvailability}}}

Basado en esto, aquí tienes algunas sugerencias de viaje optimizadas:
`,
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
