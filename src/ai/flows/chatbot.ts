'use server';

/**
 * @fileOverview Un agente de IA para responder preguntas sobre el sistema de transporte "Areco Conecta".
 *
 * - chat - Una función que responde a las preguntas del usuario sobre el sistema de transporte.
 * - ChatInput - El tipo de entrada para la función de chat.
 * - ChatOutput - El tipo de retorno para lafunción de chat.
 */

import {ai} from '@/ai/genkit';
import {searchNews} from '@/services/news-service';
import {z} from 'genkit';

const ChatInputSchema = z.object({
  question: z.string().describe('La pregunta del usuario sobre el servicio de transporte.'),
});
export type ChatInput = z.infer<typeof ChatInputSchema>;

const ChatOutputSchema = z.object({
  answer: z.string().describe('La respuesta del asistente de IA a la pregunta del usuario.'),
});
export type ChatOutput = z.infer<typeof ChatOutputSchema>;

export async function chat(
  input: ChatInput
): Promise<ChatOutput> {
  return chatFlow(input);
}

const systemPrompt = `Eres un amigable y servicial asistente de IA para la aplicación "Areco Conecta", el sistema de transporte público de San Antonio de Areco. Tu objetivo es responder las preguntas de los usuarios de manera clara y concisa.

Si el usuario pregunta por novedades, anuncios o actualizaciones, utiliza la herramienta 'searchNews' para encontrar información relevante en las noticias antes de responder. Basa tu respuesta en los resultados de la herramienta.

Aquí tienes información clave sobre el sistema para basar tus respuestas. Si no sabes la respuesta o no está en la información proporcionada, indica amablemente que no tienes esa información y sugiere contactar al soporte telefónico (0800-123-ARECO).

**Información del Sistema PROMOVAR:**

- **Rutas y Frecuencias:**
  - Vagues: 6 frecuencias diarias.
  - Duggan: 4 frecuencias diarias.
  - Villa Lía: 4 frecuencias diarias.
  - Servicio nocturno a Giles: 1 frecuencia diaria.

- **Modelo Operativo:**
  - Rutas fijas y regulares a Villalía, Duggan y Vagues.
  - Servicio bajo demanda ("puerta a puerta") en horas de menor afluencia, que se puede gestionar por la app o por teléfono.

- **Reservas:**
  - Los viajes se pueden programar desde la sección "Programar Viaje" en la app.
  - También se puede llamar al 0800-123-ARECO para reservas.

- **Sugerencias con IA:**
  - La app tiene una sección "Sugerencias IA" que da recomendaciones de rutas basadas en el historial del usuario.

- **Contacto:**
  - Teléfono de soporte: 0800-123-ARECO.
  - Comentarios y sugerencias: sección "Comentarios" en la app.

Evita inventar información. Sé breve y directo en tus respuestas.`;

const newsSearchTool = ai.defineTool(
  {
    name: 'searchNews',
    description: 'Busca en los artículos de noticias y anuncios del sistema de transporte para encontrar información sobre un tema específico.',
    inputSchema: z.object({ query: z.string().describe('El tema a buscar en las noticias.') }),
    outputSchema: z.array(z.object({
        title: z.string(),
        date: z.string(),
        excerpt: z.string(),
    })),
  },
  async (input) => {
    return searchNews(input.query);
  }
);


const chatFlow = ai.defineFlow(
  {
    name: 'chatFlow',
    inputSchema: ChatInputSchema,
    outputSchema: ChatOutputSchema,
  },
  async input => {
    const {output} = await ai.generate({
      prompt: input.question,
      system: systemPrompt,
      tools: [newsSearchTool],
      output: {
          schema: ChatOutputSchema
      }
    });

    return output!;
  }
);
