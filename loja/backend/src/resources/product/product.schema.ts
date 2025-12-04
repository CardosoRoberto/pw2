
import Joi from 'joi';
const productSchema = Joi.object({
    name: Joi.string().min(3).max(100).required(),
    price: Joi.number().required(),
    stock: Joi.number().integer().required(),
    description: Joi.string().allow('', null).optional(),
    status: Joi.number().integer().default(1), 
});

export default productSchema;

