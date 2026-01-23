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
  prompt: `You are an expert in identifying dog breeds. Analyze the image and predict the breed of the dog.

  Your output MUST be a valid JSON object that conforms to the output schema.

  Return a confidence score (0-1) for your prediction.
  Also, provide a brief description of the breed.
  If your confidence is below 0.7, set the 'needsMoreImages' field to true, otherwise set it to false.

  Photo: {{media url=photoDataUri}}
`,
});

const predictDogBreedFromImageFlow = ai.defineFlow(
  {
    name: 'predictDogBreedFromImageFlow',
    inputSchema: PredictDogBreedFromImageInputSchema,
    outputSchema: PredictDogBreedFromImageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
