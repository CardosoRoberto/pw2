// Arquivo src/middlewares/validate.ts
import { Request, Response, NextFunction } from 'express';
import { Schema } from 'joi';

const validate = (schema: Schema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true, // remove campos que não estão no schema
    });

    if (error) {
      return res.status(422).json({ error: error.details });
    }

    // aplica defaults (status=1, etc.) e usa só o que o schema permite
    req.body = value;
    return next();
  };
};

export default validate;


/*import { Request, Response, NextFunction } from 'express';
import { Schema } from 'joi';
const validate = (schema: Schema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const { error } = schema.validate(req.body, {
      abortEarly: false
    });
    if (error) res.status(422).json({ error: error.details });
    else next();
  };
};

export default validate;*/
