import { Router } from 'express';

import authRouter from '../resources/auth/auth.router';
import languageRouter from '../resources/language/language.router';
import productRouter from '../resources/product/product.router';
import userRouter from '../resources/user/user.router';
//import purchaseItemRouter from '../resources/purchaseItem/purchaseItem.router';
//import purchaseRouter from '../resources/purchase/purchase.router';

const router = Router();

router.use('/auth', authRouter);
router.use('/language', languageRouter);
router.use('/product', productRouter);
router.use('/user', userRouter);
//router.use('/purchaseItem', purchaseItemRouter);
//router.use('/purchase', purchaseRouter);

export default router;








/*import { Router } from 'express';

import authRouter from '../resources/auth/auth.router';
import languageRouter from '../resources/language/language.router';
import productRouter from '../resources/product/product.router';
import userRouter from '../resources/user/user.router';

const router = Router();

router.use('/auth', authRouter);
router.use('/language', languageRouter);
router.use('/product', productRouter);
router.use('/user', userRouter);

export default router;
*/