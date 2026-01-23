'use client';

import { useState, useRef, useTransition } from 'react';
import Image from 'next/image';
import { Upload, Dog, Info, Loader2 } from 'lucide-react';
import { predictDogBreedFromImage } from './actions';
import type { PredictDogBreedFromImageOutput } from '@/ai/flows/predict-dog-breed-from-image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { WorldMap } from '@/components/world-map';
import { breedOrigins } from './data';
import { Separator } from '@/components/ui/separator';

export default function BreedPredictorPage() {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [prediction, setPrediction] =
    useState<PredictDogBreedFromImageOutput | null>(null);
  const [isPredicting, startTransition] = useTransition();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const dogPlaceholder = PlaceHolderImages.find(
    (img) => img.id === 'dog-placeholder'
  );

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        setPrediction(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePredict = () => {
    if (!imagePreview) {
      toast({
        variant: 'destructive',
        title: 'No Image',
        description: 'Please upload an image of your dog first.',
      });
      return;
    }

    startTransition(async () => {
      try {
        const result = await predictDogBreedFromImage(imagePreview);
        setPrediction(result);
      } catch (error) {
        console.error(error);
        toast({
          variant: 'destructive',
          title: 'Prediction Failed',
          description:
            error instanceof Error
              ? error.message
              : 'An unknown error occurred.',
        });
        setPrediction(null);
      }
    });
  };

  const getProgressColor = (confidence: number) => {
    if (confidence > 0.7) return 'bg-green-500';
    if (confidence > 0.4) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="container mx-auto p-4">
      {/* Breed Predictor Section */}
      <div className="mb-12">
        <div className="mb-8 text-center">
          <h1 className="mb-2 font-headline text-4xl font-bold">
            Breed Predictor
          </h1>
          <p className="text-muted-foreground">
            Curious about your dog's breed? Upload a photo and let our AI tell
            you!
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <Card className="flex flex-col">
            <CardHeader>
              <CardTitle>1. Upload a Photo</CardTitle>
              <CardDescription>
                For best results, use a clear, front-facing photo.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col items-center justify-center">
              <div className="relative mb-4 aspect-square w-full max-w-sm overflow-hidden rounded-lg border">
                <Image
                  src={imagePreview || dogPlaceholder?.imageUrl || ''}
                  alt="Dog for breed prediction"
                  fill
                  className="object-cover"
                  data-ai-hint={dogPlaceholder?.imageHint}
                />
              </div>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageChange}
                accept="image/*"
                className="hidden"
              />
              <Button
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="mr-2" /> Upload Image
              </Button>
            </CardContent>
            <CardFooter>
              <Button
                className="w-full"
                onClick={handlePredict}
                disabled={!imagePreview || isPredicting}
              >
                {isPredicting ? (
                  <>
                    <Loader2 className="mr-2 animate-spin" />
                    Predicting...
                  </>
                ) : (
                  <>
                    <Dog className="mr-2" /> Predict Breed
                  </>
                )}
              </Button>
            </CardFooter>
          </Card>

          <div className="flex items-center justify-center">
            {isPredicting ? (
              <Card className="flex h-full w-full flex-col items-center justify-center">
                <CardContent className="flex flex-col items-center gap-4 p-6 text-center">
                  <Loader2 className="h-12 w-12 animate-spin text-primary" />
                  <p className="font-semibold">Analyzing image...</p>
                  <p className="text-sm text-muted-foreground">
                    Our AI is sniffing out the details. Hold tight!
                  </p>
                </CardContent>
              </Card>
            ) : prediction ? (
              <Card className="w-full">
                <CardHeader>
                  <CardTitle>2. Prediction Result</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="font-headline text-2xl font-bold">
                      {prediction.breed}
                    </h3>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Confidence</label>
                    <div className="flex items-center gap-2">
                      <Progress
                        value={prediction.confidence * 100}
                        indicatorClassName={getProgressColor(
                          prediction.confidence
                        )}
                      />
                      <span className="font-bold">
                        {(prediction.confidence * 100).toFixed(0)}%
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {prediction.description}
                  </p>
                  {prediction.needsMoreImages && (
                    <Alert>
                      <Info className="h-4 w-4" />
                      <AlertDescription>
                        Confidence is a bit low. For a better prediction, try a
                        clearer photo or a different angle.
                      </AlertDescription>
                    </Alert>
                  )}
                </CardContent>
              </Card>
            ) : (
              <Card className="flex h-full w-full flex-col items-center justify-center bg-muted/50">
                <CardContent className="flex flex-col items-center gap-4 p-6 text-center">
                  <Info className="h-12 w-12 text-muted-foreground" />
                  <p className="font-semibold">Awaiting Prediction</p>
                  <p className="text-sm text-muted-foreground">
                    Upload an image and click predict to see the results here.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>

      <Separator className="my-12" />

      {/* World Map Section */}
      <div className="mb-8 text-center">
        <h1 className="mb-2 font-headline text-4xl font-bold">
          A Dog's World
        </h1>
        <p className="text-muted-foreground">
          Explore the globe to discover where your favorite dog breeds
          originated. Hover over a country to see the breeds that call it home.
        </p>
      </div>
      <div className="relative mx-auto w-full max-w-5xl">
        <WorldMap data={breedOrigins} />
      </div>
    </div>
  );
}
