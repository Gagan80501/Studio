'use server';
/**
 * @fileOverview Predicts the breed of a dog from an image.
 *
 * - predictDogBreedFromImage - A function that handles the breed prediction process.
 * - PredictDogBreedFromImageInput - The input type for the predictDogBreedFromImage function.
 * - PredictDogBreedFromImageOutput - The return type for the predictDogBreedFromImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictDogBreedFromImageInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a dog, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type PredictDogBreedFromImageInput = z.infer<typeof PredictDogBreedFromImageInputSchema>;

const PredictDogBreedFromImageOutputSchema = z.object({
  breed: z.string().describe('The predicted breed of the dog.'),
  confidence: z.number().describe('The confidence score of the prediction (0-1).'),
  description: z.string().describe('A description of the breed.'),
  needsMoreImages: z.boolean().describe('Whether the model needs more images to provide a confident answer.'),
});
export type PredictDogBreedFromImageOutput = z.infer<typeof PredictDogBreedFromImageOutputSchema>;

export async function predictDogBreedFromImage(input: PredictDogBreedFromImageInput): Promise<PredictDogBreedFromImageOutput> {
  return predictDogBreedFromImageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictDogBreedFromImagePrompt',
  input: {schema: PredictDogBreedFromImageInputSchema},
  output: {schema: PredictDogBreedFromImageOutputSchema},
  prompt: `You are an expert dog breed identifier. Analyze the image provided and return ONLY a valid JSON object that adheres to the provided output schema.

Your task is to:
1. Identify the dog's breed.
2. Provide a confidence score for your prediction, from 0.0 to 1.0.
3. Write a brief, one or two-sentence description of the breed's key characteristics.
4. Set 'needsMoreImages' to true if your confidence score is below 0.7, otherwise set it to false.

IMPORTANT: Do not include any text, markdown, or commentary outside of the JSON object itself. The output must be raw JSON, not wrapped in a markdown code block.

Image to analyze: {{media url=photoDataUri}}`,
});

const predictDogBreedFromImageFlow = ai.defineFlow(
  {
    name: 'predictDogBreedFromImageFlow',
    inputSchema: PredictDogBreedFromImageInputSchema,
    outputSchema: PredictDogBreedFromImageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error(
        'The AI failed to generate a valid prediction. Please try a clearer image.'
      );
    }
    return output;
  }
);
