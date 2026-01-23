
export type Seller = {
    name: string;
    location: string;
    avatarId: string;
};

export type Product = {
    id: string;
    name: string;
    description: string;
    price: number;
    seller: Seller;
    imageId: string;
};

export const sellers = {
    pawsAndPlay: {
        name: 'Paws & Play',
        location: 'New York, NY',
        avatarId: 'seller-paws-play',
    },
    theCanineCorner: {
        name: 'The Canine Corner',
        location: 'San Francisco, CA',
        avatarId: 'seller-canine-corner',
    }
}

export const products: Product[] = [
    {
        id: '1',
        name: 'DuraChew Bone',
        description: 'An ultra-durable nylon bone for powerful chewers. Helps clean teeth.',
        price: 12.99,
        seller: sellers.pawsAndPlay,
        imageId: 'product-dura-chew-bone',
    },
    {
        id: '2',
        name: 'Brainy Puzzle Feeder',
        description: "Engage your dog's mind with this interactive treat-dispensing puzzle.",
        price: 24.50,
        seller: sellers.theCanineCorner,
        imageId: 'product-brainy-puzzle-feeder',
    },
    {
        id: '3',
        name: 'OrthoDream Bed',
        description: 'Memory foam bed for ultimate comfort and joint support. Machine washable cover.',
        price: 79.99,
        seller: sellers.pawsAndPlay,
        imageId: 'product-ortho-dream-bed',
    },
    {
        id: '4',
        name: 'Classic Leather Collar',
        description: 'Handcrafted from genuine leather with solid brass hardware. Adjustable for a perfect fit.',
        price: 35.00,
        seller: sellers.theCanineCorner,
        imageId: 'product-classic-leather-collar',
    },
    {
        id: '5',
        name: 'Tough Rope Toy',
        description: 'A sturdy rope toy perfect for games of tug-of-war.',
        price: 15.89,
        seller: sellers.pawsAndPlay,
        imageId: 'product-tough-rope-toy',
    },
    {
        id: '6',
        name: 'Agility Weave Poles',
        description: 'Set of 6 weave poles to practice agility training.',
        price: 120.00,
        seller: sellers.theCanineCorner,
        imageId: 'product-agility-weave-poles',
    },
    {
        id: '7',
        name: 'Gentle Grooming Glove',
        description: 'A soft grooming glove that removes loose hair while petting your dog.',
        price: 14.50,
        seller: sellers.pawsAndPlay,
        imageId: 'product-gentle-grooming-glove',
    },
    {
        id: '8',
        name: 'Plush Squeaky Toy',
        description: 'A soft and cuddly toy with an irresistible squeaker inside.',
        price: 9.99,
        seller: sellers.theCanineCorner,
        imageId: 'product-plush-squeaky-toy',
    },
    {
        id: '9',
        name: 'Heavy Duty Leash',
        description: 'A strong leash for large breeds, with a comfortable handle.',
        price: 22.00,
        seller: sellers.pawsAndPlay,
        imageId: 'product-heavy-duty-leash',
    },
    {
        id: '10',
        name: 'Cooling Mat',
        description: 'A pressure-activated cooling mat for hot summer days.',
        price: 30.00,
        seller: sellers.theCanineCorner,
        imageId: 'product-cooling-mat',
    },
    {
        id: '11',
        name: 'Tiny Tennis Balls',
        description: 'A set of 3 mini tennis balls perfect for small breeds.',
        price: 8.99,
        seller: sellers.pawsAndPlay,
        imageId: 'product-tiny-tennis-balls',
    },
    {
        id: '12',
        name: 'Elegant Silk Pillow',
        description: 'A luxurious silk pillow for the most pampered of hounds.',
        price: 45.00,
        seller: sellers.theCanineCorner,
        imageId: 'product-elegant-silk-pillow',
    },
];
