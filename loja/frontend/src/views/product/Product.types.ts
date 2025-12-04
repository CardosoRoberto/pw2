 export interface ProductDto {
    name: string;
    id: string;
    description: string | null;
    price: string;
    stock: number;
    createdAt: Date;
    updatedAt: Date;
}

export interface CreateProductDto {
    name: string;
    description?: string;
    price: number;
    stock: number;
}