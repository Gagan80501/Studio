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

const evaluateAdditionalImagesNeededTool = ai.defineTool({
  name: 'evaluateAdditionalImagesNeeded',
  description: 'Evaluates if the model needs more images to provide a confident answer based on the confidence score.',
  inputSchema: z.object({
    confidence: z.number().describe('The confidence score of the prediction (0-1).'),
  }),
  outputSchema: z.boolean().describe('Whether the model needs more images to provide a confident answer.'),
},
async (input) => {
  // If the confidence is less than 0.7, return true, otherwise false.
  return input.confidence < 0.7;
});

const prompt = ai.definePrompt({
  name: 'predictDogBreedFromImagePrompt',
  input: {schema: PredictDogBreedFromImageInputSchema},
  output: {schema: PredictDogBreedFromImageOutputSchema},
  tools: [evaluateAdditionalImagesNeededTool],
  prompt: `You are an expert in identifying dog breeds.  Analyze the image and predict the breed of the dog.

  Return a confidence score (0-1) for your prediction.
  Also, provide a brief description of the breed.

  Photo: {{media url=photoDataUri}}
  \n
  Based on the confidence score, use the evaluateAdditionalImagesNeeded tool to determine if more images are needed to provide a confident answer.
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
