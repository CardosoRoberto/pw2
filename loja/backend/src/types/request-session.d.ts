import type { UserTypes } from '../resources/userType/userType.constants';

declare module 'express-serve-static-core' {
  interface Request {
    session?: {
      
      destroy: (callback?: (err?: Error | null) => void) => void;
      userType?: UserTypes;
      userId?: string;
    };
  }
}
