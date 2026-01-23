'use client';

import { useState, useRef, useTransition } from 'react';
import Image from 'next/image';
import { UploadCloud, Dog, Loader2, AlertCircle, Sparkles } from 'lucide-react';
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
import { predictDogBreedFromImage } from './actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import type { PredictDogBreedFromImageOutput } from '@/ai/flows/predict-dog-breed-from-image';
import { cn } from '@/lib/utils';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const placeholderImage = PlaceHolderImages.find(
  (img) => img.id === 'dog-placeholder'
)!;

export default function BreedPredictorPage() {
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [prediction, setPrediction] =
    useState<PredictDogBreedFromImageOutput | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
      setPrediction(null);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const selectedFile = e.dataTransfer.files?.[0];
    if (selectedFile && selectedFile.type.startsWith('image/')) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
      setPrediction(null);
    }
  };

  const handleSubmit = async () => {
    if (!preview) return;

    startTransition(async () => {
      try {
        const result = await predictDogBreedFromImage(preview);
        setPrediction(result);
      } catch (error) {
        toast({
          variant: 'destructive',
          title: 'Prediction Failed',
          description:
            error instanceof Error ? error.message : 'An unknown error occurred.',
        });
      }
    });
  };

  const confidenceValue = prediction ? prediction.confidence * 100 : 0;
  const confidenceColor =
    confidenceValue > 70
      ? 'bg-green-500'
      : confidenceValue > 40
      ? 'bg-yellow-500'
      : 'bg-red-500';

  return (
    <div className="container mx-auto max-w-4xl">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <Card className="flex h-full flex-col">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">
              Upload Your Dog's Photo
            </CardTitle>
            <CardDescription>
              Let our AI tell you what breed your furry friend is!
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col items-center justify-center">
            <div
              className="mt-1 flex w-full cursor-pointer justify-center rounded-lg border-2 border-dashed border-border px-6 pb-6 pt-5 transition-colors hover:border-primary"
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
            >
              <div className="space-y-1 text-center">
                {preview ? (
                  <div className="relative mx-auto h-64 w-64">
                    <Image
                      src={preview}
                      alt="Dog preview"
                      fill
                      className="rounded-md object-cover"
                    />
                  </div>
                ) : (
                  <>
                    <UploadCloud className="mx-auto h-12 w-12 text-muted-foreground" />
                    <div className="flex text-sm text-muted-foreground">
                      <p className="pl-1">
                        Drag and drop an image or click to upload
                      </p>
                      <input
                        ref={fileInputRef}
                        id="file-upload"
                        name="file-upload"
                        type="file"
                        className="sr-only"
                        accept="image/*"
                        onChange={handleFileChange}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      PNG, JPG, GIF up to 10MB
                    </p>
                  </>
                )}
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button
              onClick={handleSubmit}
              disabled={!preview || isPending}
              className="w-full"
            >
              {isPending ? (
                <Loader2 className="animate-spin" />
              ) : (
                <>
                  <Sparkles className="mr-2" />
                  Predict Breed
                </>
              )}
            </Button>
          </CardFooter>
        </Card>

        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">
              Prediction Result
            </CardTitle>
            <CardDescription>
              Our AI's best guess for your dog's breed.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-1">
            {isPending ? (
              <div className="flex h-full items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                  <Loader2 className="h-12 w-12 animate-spin text-primary" />
                  <p className="text-muted-foreground">Analyzing your doggo...</p>
                </div>
              </div>
            ) : prediction ? (
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-muted-foreground">
                    Predicted Breed
                  </h3>
                  <p className="font-headline text-3xl font-bold text-primary">
                    {prediction.breed}
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-muted-foreground">
                    Confidence
                  </h3>
                  <div className="flex items-center gap-2">
                    <Progress
                      value={confidenceValue}
                      indicatorClassName={confidenceColor}
                    />
                    <span className="font-bold">
                      {confidenceValue.toFixed(0)}%
                    </span>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-muted-foreground">
                    About this Breed
                  </h3>
                  <p className="text-sm text-foreground/80">
                    {prediction.description}
                  </p>
                </div>
                {prediction.needsMoreImages && (
                  <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Low Confidence</AlertTitle>
                    <AlertDescription>
                      The AI is not very sure. For a better prediction, try
                      uploading clearer photos from different angles.
                    </AlertDescription>
                  </Alert>
                )}
              </div>
            ) : (
              <div className="flex h-full flex-col items-center justify-center rounded-lg border-2 border-dashed border-border p-8 text-center">
                <Dog className="h-16 w-16 text-muted-foreground" />
                <p className="mt-4 text-muted-foreground">
                  Your dog's breed prediction will appear here.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
