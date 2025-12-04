
import { Request, Response } from 'express';
import {
  alreadyExists,
  createProduct,
  listProducts,
  findProductById,
  updateProduct,
  deleteProduct,
} from './product.service';
import {
  ProductCreateDto,
  ProductUpdateDto,
  ProductDto,
} from './product.types';

async function create(req: Request, res: Response) {
  const payload = req.body as ProductCreateDto;

  try {
    if (await alreadyExists(payload.name)) {
      return res.status(400).json({ msg: 'Produto já existe.' });
    }

    const newProduct: ProductDto = await createProduct(payload);
    return res.status(201).json(newProduct);
  } catch (error) {
    console.error('Erro ao criar produto:', error);
    return res.status(500).json({
      error: 'Internal Server Error',
      message: 'Algo deu errado ao criar o produto.',
    });
  }
}

async function index(_req: Request, res: Response) {
  try {
    const products: ProductDto[] = await listProducts();
    return res.status(200).json(products);
  } catch (error) {
    console.error('Erro ao listar produtos:', error);
    return res.status(500).json({
      error: 'Internal Server Error',
      message: 'Algo deu errado ao listar os produtos.',
    });
  }
}

async function read(req: Request, res: Response) {
  const id = req.params.id;

  if (!id) {
    return res.status(400).json({ msg: 'ID do produto é obrigatório.' });
  }

  try {
    const products = await findProductById(id);

    if (!products) {
      return res.status(404).json({ msg: 'Produto não encontrado.' });
    }

    return res.status(200).json(products);
  } catch (error) {
    console.error('Erro ao buscar produto:', error);
    return res.status(500).json({
      error: 'Internal Server Error',
      message: 'Algo deu errado ao buscar o produto.',
    });
  }
}
async function update(req: Request, res: Response) {
  const id = req.params.id as string;
  const payload = req.body as ProductUpdateDto;

  try {
    const updated = await updateProduct(id, payload);
    return res.status(200).json(updated);
  } catch (error) {
    console.error('Erro ao atualizar produto:', error);
    return res.status(500).json({
      error: 'Internal Server Error',
      message: 'Algo deu errado ao atualizar o produto.',
    });
  }
}

async function remove(req: Request, res: Response) {
  const id = req.params.id as string;

  try {
    await deleteProduct(id);
    return res.status(204).send();
  } catch (error) {
    console.error('Erro ao remover produto:', error);
    return res.status(500).json({
      error: 'Internal Server Error',
      message: 'Algo deu errado ao remover o produto.',
    });
  }
}

export default {
  create,
  index,
  read,
  update,
  remove,
};
