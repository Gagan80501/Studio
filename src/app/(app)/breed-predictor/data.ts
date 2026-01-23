export type BreedData = {
  country: string;
  breeds: string[];
  pathId: string; // To link with SVG path
};

export const breedOrigins: BreedData[] = [
  {
    country: 'Germany',
    pathId: 'DE',
    breeds: [
      'German Shepherd',
      'Dachshund',
      'Poodle',
      'Boxer',
      'Great Dane',
      'Rottweiler',
      'Doberman Pinscher',
    ],
  },
  {
    country: 'United Kingdom',
    pathId: 'GB',
    breeds: [
      'Beagle',
      'Golden Retriever',
      'Bulldog',
      'Yorkshire Terrier',
      'English Springer Spaniel',
      'Border Collie',
    ],
  },
  {
    country: 'France',
    pathId: 'FR',
    breeds: [
      'French Bulldog',
      'Bichon Frise',
      'Basset Hound',
      'Great Pyrenees',
      'Poodle (Standard)',
    ],
  },
  {
    country: 'China',
    pathId: 'CN',
    breeds: [
      'Chow Chow',
      'Dhole',
      'Lhasa Apso',
      'Pekingese',
      'Pug',
      'Shih Tzu',
      'Tibetan Mastiff',
      'Tibetan Terrier',
    ],
  },
  {
    country: 'Japan',
    pathId: 'JP',
    breeds: ['Akita', 'Shiba Inu', 'Japanese Chin', 'Tosa'],
  },
  {
    country: 'Russia',
    pathId: 'RU',
    breeds: ['Siberian Husky', 'Black Russian Terrier', 'Borzoi', 'Samoyed'],
  },
  {
    country: 'Australia',
    pathId: 'AU',
    breeds: ['Australian Shepherd', 'Australian Cattle Dog', 'Silky Terrier'],
  },
    {
    country: 'Canada',
    pathId: 'CA',
    breeds: ['Labrador Retriever', 'Newfoundland', 'Nova Scotia Duck Tolling Retriever'],
  },
  {
    country: 'United States',
    pathId: 'US',
    breeds: ['Boston Terrier', 'Alaskan Malamute', 'American Staffordshire Terrier', 'Chesapeake Bay Retriever'],
  },
   {
    country: 'Mexico',
    pathId: 'MX',
    breeds: ['Chihuahua', 'Xoloitzcuintli'],
  },
];
