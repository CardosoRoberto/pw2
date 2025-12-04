import Joi from 'joi';
const productSchema = Joi.object({
name: Joi.string().min(3).max(50).required().messages({
  'string.min': `"Nome Precisa ter mais de 3 caracteres"`,
}),
description: Joi.string().min(3).max(500).required().messages({
  'string.min': `"Descrição Precisa ter mais de 3 caracteres"`,
}),
price: Joi.number().required(),
stock: Joi.number().integer().required().messages({
  'number.base': `"Estoque Precisa ser um número inteiro"`,
}),
});
export default productSchema;