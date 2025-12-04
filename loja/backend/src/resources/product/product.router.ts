import { Router } from 'express';
import validate from '../../middlewares/validate';
import productController from './product.controller';
import productSchema from './product.schema';
import checkAuthorization from '../../middlewares/checkAutorization';

const router = Router();

router.get('/', productController.index);
router.post('/', productController.create);
router.get('/:id', productController.read);
router.put('/:id', checkAuthorization, validate(productSchema), productController.update);
router.delete('/:id', checkAuthorization, productController.remove);


export default router;
