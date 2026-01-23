'use server';

/**
 * @fileOverview A flow for the Doggo Assistant, which answers questions about dog breeds, food, and marketplace information.
 *
 * - doggoAssistant - A function that handles the Doggo Assistant process.
 * - DoggoAssistantInput - The input type for the doggoAssistant function.
 * - DoggoAssistantOutput - The return type for the doggoAssistant function.
 */

import {ai} from '@/ai/genkit';
import { searchProducts } from '@/services/product-search';
import {z} from 'genkit';

const searchDogProductsTool = ai.defineTool(
  {
    name: 'searchDogProducts',
    description: 'Search for dog products like food, toys, and accessories.',
    inputSchema: z.object({ query: z.string().describe('The search query for products.') }),
    outputSchema: z.array(
      z.object({
        id: z.string(),
        name: z.string(),
        description: z.string(),
        price: z.number(),
      })
    ),
  },
  async ({ query }) => {
    const results = await searchProducts(query);
    return results.map(({ id, name, description, price }) => ({ id, name, description, price }));
  }
);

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
  tools: [searchDogProductsTool],
  prompt: `You are a helpful and friendly dog assistant named Woofie for an online store called "WoofWise".
Your goal is to assist users with their questions about dog breeds, and products available in the store like food, toys, and other accessories.

When a user asks about products, use the 'searchDogProducts' tool to find relevant items from the store.
When presenting product information, list the name, price, and a brief description.

Be friendly and use dog-related puns where appropriate.

User's question: {{query}}`,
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
