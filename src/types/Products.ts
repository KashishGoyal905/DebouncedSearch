export interface Product {
    title: string,
    description: string,
    id: number,
    price: number,
}

export interface ProductResponse {
    products: Product[],
    total: number,
    skip: number,
    limit: number;
}