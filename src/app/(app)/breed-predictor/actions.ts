'use server';

import {
  predictDogBreedFromImage as predictDogBreedFromImageFlow,
  type PredictDogBreedFromImageOutput,
} from '@/ai/flows/predict-dog-breed-from-image';

export async function predictDogBreedFromImage(
  photoDataUri: string
): Promise<PredictDogBreedFromImageOutput> {
  try {
    const result = await predictDogBreedFromImageFlow({ photoDataUri });
    return result;
  } catch (error) {
    console.error('Error predicting dog breed:', error);
    if (error instanceof Error) {
      if (error.message.includes('429')) {
        throw new Error(
          'You have made too many requests. Please wait a minute and try again.'
        );
      }
      // Pass the more specific error message from the flow
      throw new Error(error.message);
    }
    throw new Error('Failed to predict dog breed. An unknown error occurred.');
  }
}
