import { WorldMap } from '@/components/world-map';
import { breedOrigins } from './data';

export default function BreedOriginsPage() {
  return (
    <div className="container mx-auto p-4">
      <div className="mb-8 text-center">
        <h1 className="mb-2 font-headline text-4xl font-bold">A Dog's World</h1>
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
