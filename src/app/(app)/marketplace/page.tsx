
'use client';

import Image from 'next/image';
import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { products } from './data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useToast } from '@/hooks/use-toast';

export default function MarketplacePage() {
  const { toast } = useToast();

  const handleAddToCart = (productName: string) => {
    toast({
      title: 'Added to Cart',
      description: `${productName} has been added to your cart.`,
    });
  };

  return (
    <div className="container mx-auto p-4">
      <div className="mb-8 text-center">
        <h1 className="mb-2 font-headline text-4xl font-bold">Marketplace</h1>
        <p className="text-muted-foreground">
          Discover top-quality products for your furry friend, from durable toys
          to comfortable beds.
        </p>
      </div>

      <div className="mb-8 flex justify-center">
        <Select>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="All Breeds" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Breeds</SelectItem>
            <SelectItem value="small">Small Breeds</SelectItem>
            <SelectItem value="medium">Medium Breeds</SelectItem>
            <SelectItem value="large">Large Breeds</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => {
          const productImage = PlaceHolderImages.find(
            (img) => img.id === product.imageId
          );
          const sellerAvatar = PlaceHolderImages.find(
            (img) => img.id === product.seller.avatarId
          );

          return (
            <Card
              key={product.id}
              className="group flex flex-col overflow-hidden"
            >
              <div className="relative aspect-square w-full overflow-hidden">
                {productImage && (
                  <Image
                    src={productImage.imageUrl}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={productImage.imageHint}
                  />
                )}
              </div>
              <CardContent className="flex flex-grow flex-col p-4">
                <h3 className="font-headline text-lg font-semibold">
                  {product.name}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {product.description}
                </p>
                <div className="mt-4 flex items-center gap-2">
                  {sellerAvatar && (
                    <Avatar className="h-6 w-6">
                      <AvatarImage
                        src={sellerAvatar.imageUrl}
                        alt={product.seller.name}
                        data-ai-hint={sellerAvatar.imageHint}
                      />
                      <AvatarFallback>
                        {product.seller.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                  )}
                  <div>
                    <p className="text-xs font-semibold">
                      {product.seller.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {product.seller.location}
                    </p>
                  </div>
                </div>
                <div className="flex-grow" /> {/* Spacer */}
                <div className="mt-4 flex items-center justify-between">
                  <p className="text-lg font-bold">
                    ${product.price.toFixed(2)}
                  </p>
                  <Button
                    size="sm"
                    onClick={() => handleAddToCart(product.name)}
                  >
                    <ShoppingCart />
                    Add to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
