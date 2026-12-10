import type { ProductResponse } from "../types/Products";

export default async function fetchProducts(debouncedQuery: string, signal: AbortSignal): Promise<ProductResponse> {
    const response = await fetch(`https://dummyjson.com/products/search?q=${encodeURIComponent(debouncedQuery)}&limit=10`, { signal });

    if (!response.ok) {
        throw new Error("error finding products");
    }

    return response.json() as Promise<ProductResponse>;
}