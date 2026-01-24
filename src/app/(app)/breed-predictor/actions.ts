'use server';

import {
  predictDogBreedFromImage as predictDogBreedFromImageFlow,
  type PredictDogBreedFromImageOutput,
} from '@/ai/flows/predict-dog-breed-from-image';

export async function predictDogBreedFromImage(
  photoDataUri: string
): Promise<PredictDogBreedFromImageOutput | { error: string }> {
  try {
    const result = await predictDogBreedFromImageFlow({ photoDataUri });
    return result;
  } catch (error) {
    console.error('Error predicting dog breed:', error);
    if (error instanceof Error) {
      if (error.message.includes('429')) {
        return {
          error:
            'You have made too many requests. Please wait a minute and try again.',
        };
      }
      // Pass the more specific error message from the flow
      return { error: error.message };
    }
    return { error: 'Failed to predict dog breed. An unknown error occurred.' };
  }
}
