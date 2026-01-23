
import type { Seller } from '@/app/(app)/marketplace/data';
import { sellers } from '@/app/(app)/marketplace/data';

export type FoodProduct = {
    id: string;
    name: string;
    description: string;
    price: number;
    seller: Seller;
    imageId: string;
};

export const foodProducts: FoodProduct[] = [
    {
        id: 'food-1',
        name: 'Oceanic Salmon Feast',
        description: 'Grain-free formula with real salmon and sweet potatoes for all life stages.',
        price: 55.99,
        seller: sellers.pawsAndPlay,
        imageId: 'food-oceanic-salmon-feast',
    },
    {
        id: 'food-2',
        name: 'Puppy Power Chicken',
        description: 'High-protein blend with DHA for brain development. Perfect for puppies.',
        price: 48.50,
        seller: sellers.theCanineCorner,
        imageId: 'food-puppy-power-chicken',
    },
    {
        id: 'food-3',
        name: 'Gentle Tummy Lamb',
        description: 'Limited ingredient diet designed for dogs with food sensitivities.',
        price: 62.00,
        seller: sellers.pawsAndPlay,
        imageId: 'food-gentle-tummy-lamb',
    },
    {
        id: 'food-4',
        name: 'Primal Raw Toppers',
        description: "Boost your dog's kibble with these nutrient-rich, freeze-dried raw bites.",
        price: 28.99,
        seller: sellers.theCanineCorner,
        imageId: 'food-primal-raw-toppers',
    },
    {
        id: 'food-5',
        name: 'Senior Vitality Chicken',
        description: 'Specially formulated for senior dogs to support joint health and mobility.',
        price: 58.99,
        seller: sellers.pawsAndPlay,
        imageId: 'food-senior-vitality-chicken',
    },
    {
        id: 'food-6',
        name: 'Weight Management Turkey',
        description: 'A lower-calorie formula to help your dog maintain a healthy weight.',
        price: 54.50,
        seller: sellers.theCanineCorner,
        imageId: 'food-weight-management-turkey',
    },
    {
        id: 'food-7',
        name: 'Small Breed Beef & Barley',
        description: 'Tiny, easy-to-chew kibble packed with flavor and nutrients for small breeds.',
        price: 45.00,
        seller: sellers.pawsAndPlay,
        imageId: 'food-small-breed-beef-barley',
    },
    {
        id: 'food-8',
        name: 'Large Breed Joint Support',
        description: 'Fortified with glucosamine and chondroitin for large breed joint health.',
        price: 65.00,
        seller: sellers.theCanineCorner,
        imageId: 'food-large-breed-joint-support',
    },
];
