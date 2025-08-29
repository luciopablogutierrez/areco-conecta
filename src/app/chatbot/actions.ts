'use server';

import { chat, type ChatInput } from '@/ai/flows/chatbot';

export async function getChatbotResponse(input: ChatInput) {
  try {
    const result = await chat(input);
    return result;
  } catch (error) {
    console.error('Error getting chatbot response:', error);
    return { answer: 'Lo siento, no pude procesar tu pregunta en este momento.' };
  }
}
