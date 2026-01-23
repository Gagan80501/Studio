'use server';

import {
  doggoAssistant as doggoAssistantFlow,
  type DoggoAssistantOutput,
} from '@/ai/flows/doggo-assistant';

export async function getDoggoResponse(
  query: string
): Promise<DoggoAssistantOutput> {
  try {
    const result = await doggoAssistantFlow({ query });
    return result;
  } catch (error) {
    console.error('Error in Doggo Assistant:', error);
    throw new Error('The assistant is taking a nap. Please try again later.');
  }
}
