import jwt from "jsonwebtoken";
import { env } from "../../platform/config/env.js";

interface TokenUser {
  id: string;
  email: string;
  name: string;
}

const generateToken = (user: TokenUser) => {
  return jwt.sign({ id: user.id, email: user.email, name: user.name }, env.jwtSecret, {
    expiresIn: env.accessTokenExpiry,
  } as jwt.SignOptions);
};

export { generateToken };
