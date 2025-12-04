// backend/src/resources/product/product.service.ts
import prisma from '../../utils/prismaClient';
import {
  ProductCreateDto,
  ProductDto,
  ProductUpdateDto,
} from './product.types';

// Função auxiliar para converter o objeto do Prisma (que usa Decimal) em DTO (number)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapProductToDto(product: any): ProductDto {
  return {
    id: product.id,
    name: product.name,
    description: product.description,
    price: Number(product.price), // Decimal -> number
    status: product.status,
    stock: product.stock,
    createdAt: product.createdAt,
    updatedAt: product.updatedAt,
  };
}

// Lista todos os produtos
export async function listProducts(): Promise<ProductDto[]> {
  const products = await prisma.product.findMany();
  return products.map(mapProductToDto);
}

/*export const getProduct = async (id: string): Promise<ProductDto | null> => {
  return prisma.product.findFirst({
    where: { id },
  });
}*/

// Busca um produto pelo id
export async function findProductById(id: string): Promise<ProductDto | null> {
  const product = await prisma.product.findUnique({
    where: { id },
  });

  return product ? mapProductToDto(product) : null;
}

export async function alreadyExists(name: string): Promise<boolean> {
  const existing = await prisma.product.findUnique({
    where: { name }, 
  });
  return !!existing;
}

// Cria produto
export async function createProduct(
  data: ProductCreateDto,
): Promise<ProductDto> {
  const created = await prisma.product.create({
    data: data as any, 
  });

  return mapProductToDto(created);
}


export async function updateProduct(
  id: string,
  data: ProductUpdateDto,
): Promise<ProductDto> {
  const updated = await prisma.product.update({
    where: { id },
   
    data: data as any,
  });

  return mapProductToDto(updated);
}


export async function deleteProduct(id: string): Promise<ProductDto> {
  const deleted = await prisma.product.delete({
    where: { id },
  });

  return mapProductToDto(deleted);
}
