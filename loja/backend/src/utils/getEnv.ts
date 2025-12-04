import dotenv from "dotenv";
import { cleanEnv, str, port, url } from "envalid";

dotenv.config();

function getEnv() {
  return cleanEnv(process.env, {
    FRONTEND_URL: url(),
    PORT: port({ default: 6677 }),
    NODE_ENV: str({ choices: ["development", "production"] }),
    SESSION_SECRET: str(),
  });
}


export default getEnv;
