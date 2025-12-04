
export interface ProductDto {
  id: string;
  name: string;
  description: string | null;
  price: number;     
  status: number;
  stock: number;
  createdAt?: Date ;
  updatedAt?: Date;
}

export type ProductCreateDto = Omit<ProductDto, 'id' | 'createdAt' | 'updatedAt'>;


export type ProductUpdateDto = Partial<ProductCreateDto>;





