// src/resources/auth/auth.controller.ts
import { Request, Response } from 'express';
import type { Session, SessionData } from 'express-session'; // ⬅ tipos
import 'express-session';
//import { getUser } from '../user/user.service';

import { authenticateUser, createUser, findUserByEmail } from './auth.service';
import { LoginDto, SignUpDto } from './auth.type';
import { ReasonPhrases, StatusCodes } from 'http-status-codes';

declare module 'express-session' {
  interface SessionData {
    userId?: string;
    userType?: string;
  }
}

type UserSession = Session & SessionData;

const toPublicUser = (user: { password?: string } & Record<string, unknown>) => {
  const { password, ...rest } = user;
  void password;
  return rest;
};

const login = async (req: Request, res: Response) => {
  const data = req.body as LoginDto;

  try {
    const user = await authenticateUser(data);
    if (!user) {
      return res
        .status(StatusCodes.UNAUTHORIZED)
        .json({ msg: 'Credenciais inválidas' });
    }

    if (req.session) {
      const session = req.session as unknown as UserSession; // ⬅ double-cast via unknown para satisfazer o TS
      session.userId = user.id;
      session.userType = user.userTypeId;
    }

    return res.status(StatusCodes.OK).json(toPublicUser(user));
  } catch (err) {
    console.error(err);
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ msg: 'Erro interno do servidor' });
  }
};

const logout = async (req: Request, res: Response) => {
  if (!req.session) {
    return res.status(StatusCodes.OK).json(ReasonPhrases.OK);
  }

  req.session.destroy((err: unknown) => {
    if (err) {
      console.error('Session destroy error:', err);
      return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(err);
    }
    return res.status(StatusCodes.OK).json(ReasonPhrases.OK);
  });
};

const signup = async (req: Request, res: Response) => {
  const data = req.body as SignUpDto;

  try {
    const existingUser = await findUserByEmail(data.email);
    if (existingUser) {
      return res
        .status(StatusCodes.CONFLICT)
        .json({ msg: 'Email informado já está em uso.' });
    }

    const newUser = await createUser(data);
    return res.status(StatusCodes.CREATED).json(toPublicUser(newUser));
  } catch (err) {
    console.error(err);
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ msg: 'Erro interno do servidor' });
  }
};

export default {
  login,
  logout,
  signup,
};
