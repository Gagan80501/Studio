'use client';

import { useState } from 'react';
import type { BreedData } from '@/app/(app)/breed-predictor/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface WorldMapProps {
  data: BreedData[];
}

export function WorldMap({ data }: WorldMapProps) {
  const [activeCountry, setActiveCountry] = useState<BreedData | null>(null);

  const countryDataMap = new Map(data.map((d) => [d.pathId, d]));

  const handleMouseEnter = (e: React.MouseEvent<SVGPathElement>) => {
    const pathId = e.currentTarget.id;
    const country = countryDataMap.get(pathId);
    if (country) {
      setActiveCountry(country);
    }
  };

  const handleMouseLeave = () => {
    setActiveCountry(null);
  };
    
  // Simplified SVG paths for a world map.
  // Each path should have an id corresponding to a country code in `breedOrigins` data.
  const mapPaths = [
    { id: 'US', d: 'M135 132 L131 126 L121 121 L111 123 L105 131 L114 146 L141 144 L135 132 Z' },
    { id: 'CA', d: 'M137 125 L106 118 L104 105 L158 108 L152 120 L137 125 Z' },
    { id: 'MX', d: 'M115 148 L106 133 L111 152 L120 155 L115 148 Z' },
    { id: 'GB', d: 'M234 110 L230 104 L235 102 L239 107 L234 110 Z' },
    { id: 'FR', d: 'M242 118 L238 112 L244 110 L247 115 L242 118 Z' },
    { id: 'DE', d: 'M252 115 L248 109 L253 107 L257 112 L252 115 Z' },
    { id: 'RU', d: 'M265 90 L330 85 L335 110 L260 112 L265 90 Z' },
    { id: 'CN', d: 'M310 120 L290 118 L295 135 L320 130 L310 120 Z' },
    { id: 'JP', d: 'M345 125 L340 122 L342 130 L348 128 L345 125 Z' },
    { id: 'AU', d: 'M330 170 L315 165 L320 180 L340 175 L330 170 Z' },
  ];

  const hasData = (pathId: string) => countryDataMap.has(pathId);

  return (
    <div className="relative">
      <svg
        viewBox="0 0 400 200"
        className="h-full w-full"
        aria-label="World map"
      >
        <rect width="400" height="200" className="fill-muted/20" />
        {mapPaths.map((path) => (
          <path
            key={path.id}
            id={path.id}
            d={path.d}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className={cn(
              'fill-muted transition-colors duration-200',
              hasData(path.id) && 'cursor-pointer hover:fill-primary',
              activeCountry?.pathId === path.id && 'fill-primary'
            )}
          />
        ))}
      </svg>
      <div className="pointer-events-none absolute right-4 top-4">
        {activeCountry && (
          <Card className="w-64 animate-in fade-in zoom-in-95">
            <CardHeader>
              <CardTitle className="font-headline text-xl">
                {activeCountry.country}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-1">
                {activeCountry.breeds.map((breed) => (
                  <li key={breed}>{breed}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
