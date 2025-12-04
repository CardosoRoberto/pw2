// backend/src/index.ts
// backend/src/index.ts
import express from 'express';
import cookieParser from 'cookie-parser';
import session from 'express-session';
//import MySQLStoreFactory from 'express-mysql-session';
import { v4 as uuidv4 } from 'uuid';

import setLangCookie from './middlewares/setLangCookie';
import createLangCookie from './middlewares/createLangCookie';
import router from './router/router';
import getEnv from "./utils/getEnv";
import cors from 'cors';
const env = getEnv();
const app = express();

declare module "express-session" {
  interface SessionData {
    uid: string;
    tipoUsuario: string;
  }
}


app.use(cors({
  origin: env.FRONTEND_URL,
  credentials: true,
}));
app.use(cookieParser());
app.use(setLangCookie);
app.use(createLangCookie);
app.use(express.json());
app.use(router);
app.use(session({ // Este middleware deve vir ANTES do router
  genid: () => uuidv4(),
  secret: env.SESSION_SECRET,
  resave: true,
  saveUninitialized: true
}));


app.get("/", (req, res) => {
  res.json({ msg: "Olá, bem-vindo(a) ao curso de PW2!" });
});


app.listen(env.PORT, () => {
  console.log(`Aplicação rodando na porta ${env.PORT}.`);
});






/*import express from 'express';
import cookieParser from 'cookie-parser';
import session from 'express-session';
//import MySQLStoreFactory from 'express-mysql-session';
import { v4 as uuidv4 } from 'uuid';
import cors from 'cors';
import setLangCookie from './middlewares/setLangCookie';
import createLangCookie from './middlewares/createLangCookie';
import router from './router/router';
import getEnv from "./utils/getEnv";

const env = getEnv();
const app = express();

declare module 'express-session' {
  interface SessionData {
    userId?: string;
    userType?: string;
  }
}


app.use(cookieParser());
app.use(cors({}));
app.use(setLangCookie);
app.use(createLangCookie);
app.use(express.json());
app.use(router);
app.use(session({
genid: () => uuidv4(),
  secret: 'Hi9Cf#mK98',
  resave: true,
  saveUninitialized: true
}));


app.get("/", (req, res) => {
  res.json({ msg: "Olá, bem-vindo(a) ao curso de PW2!" });
});


app.listen(env.PORT, () => {
  console.log(`Aplicação rodando na porta ${env.PORT}.`);
});
*/