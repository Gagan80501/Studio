import { products, type Product } from '@/app/(app)/marketplace/data';
import { foodProducts, type FoodProduct } from '@/app/(app)/nutritious-food/data';

export type SearchableProduct = Product | FoodProduct;

const allProducts: SearchableProduct[] = [...products, ...foodProducts];

/**
 * Searches for products based on a query string.
 * @param query The search query.
 * @returns A promise that resolves to an array of matching products.
 */
export async function searchProducts(query: string): Promise<SearchableProduct[]> {
    const lowerCaseQuery = query.toLowerCase();
    if (!query.trim()) {
        return [];
    }
    
    return allProducts.filter(product => 
        product.name.toLowerCase().includes(lowerCaseQuery) ||
        product.description.toLowerCase().includes(lowerCaseQuery)
    );
}
