// Arquivo src/middlewares/checkAutorization.ts
// src/middlewares/checkAutorization.ts
import { NextFunction, Request, Response } from 'express';
import { UserTypes } from '../resources/userType/userType.constants';
import { ReasonPhrases, StatusCodes } from 'http-status-codes';

const checkAuthorization = (req: Request, res: Response, next: NextFunction) => {
  // userType vem da sessão (string "1", "2", etc.)
  const userType = req.session?.userType;

  // (Opcional) Log pra depuração
  console.log(
    '[checkAuthorization] session.userType =',
    userType,
    '| typeof =',
    typeof userType
  );

  // Converte para número antes de comparar com o enum
  if (Number(userType) === UserTypes.ADMIN) {
    return next();
  }

  // Se não for ADMIN, bloqueia com 403
  return res
    .status(StatusCodes.FORBIDDEN)
    .json(ReasonPhrases.FORBIDDEN);
};

export default checkAuthorization;






/*import { NextFunction, Request, Response } from 'express';

import { UserTypes } from '../resources/userType/userType.constants';
import { ReasonPhrases, StatusCodes } from 'http-status-codes';

const checkAuthorization = (req: Request, res: Response, next: NextFunction) => {
  if (req.session?.userType === UserTypes.ADMIN) next();
  else res.status (StatusCodes.FORBIDDEN).json(ReasonPhrases.FORBIDDEN);
};
  
  export default checkAuthorization;*/
  
  
  
  /**const userType = req.session?.userType;

  if (!userType || userType !== UserTypes.ADMIN) {
    return res.status(403).json({ msg: 'Acesso negado.' });
  }

  return next();
};

export default checkAuthorization;

*/


/* type UserType = (typeof UserTypes)[keyof typeof UserTypes];
type AllowedTypes = UserType | UserType[];


const checkAuthorization =
  (allowed: AllowedTypes = UserTypes.ADMIN) =>
  (req: Request, res: Response, next: NextFunction) => {
    const allowedTypes = Array.isArray(allowed) ? allowed : [allowed];
    const userType = req.session?.userType;

    if (!userType || !allowedTypes.includes(userType)) {
      return res.status(403).json({ msg: 'Acesso negado.' });
    }

    return next();
  };

export default checkAuthorization;
*/
