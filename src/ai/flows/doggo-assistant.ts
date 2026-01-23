'use server';

/**
 * @fileOverview A flow for the Doggo Assistant, which answers questions about dog breeds, food, and marketplace information.
 *
 * - doggoAssistant - A function that handles the Doggo Assistant process.
 * - DoggoAssistantInput - The input type for the doggoAssistant function.
 * - DoggoAssistantOutput - The return type for the doggoAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DoggoAssistantInputSchema = z.object({
  query: z.string().describe('The user query about dog breeds, food, or marketplace information.'),
});
export type DoggoAssistantInput = z.infer<typeof DoggoAssistantInputSchema>;

const DoggoAssistantOutputSchema = z.object({
  answer: z.string().describe('The answer to the user query.'),
});
export type DoggoAssistantOutput = z.infer<typeof DoggoAssistantOutputSchema>;

export async function doggoAssistant(input: DoggoAssistantInput): Promise<DoggoAssistantOutput> {
  return doggoAssistantFlow(input);
}

const doggoAssistantPrompt = ai.definePrompt({
  name: 'doggoAssistantPrompt',
  input: {schema: DoggoAssistantInputSchema},
  output: {schema: DoggoAssistantOutputSchema},
  prompt: `You are a helpful dog breed assistant. Answer the following question about dog breeds, food, or marketplace information:\n\n{{query}}`,
});

const doggoAssistantFlow = ai.defineFlow(
  {
    name: 'doggoAssistantFlow',
    inputSchema: DoggoAssistantInputSchema,
    outputSchema: DoggoAssistantOutputSchema,
  },
  async input => {
    const {output} = await doggoAssistantPrompt(input);
    return output!;
  }
);
