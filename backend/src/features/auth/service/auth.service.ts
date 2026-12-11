import bcrypt from "bcryptjs";
import { prisma } from "../../../platform/persistence/prisma.js";
import { generateToken } from "../../../shared/utils/generateToken.js";
import { SALT_ROUNDS } from "../../../platform/config/constants.js";

const register = async (name: string, email: string, password: string) => {
  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    throw { status: 409, message: "User already exists" };
  }

  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await prisma.user.create({ data: { name, email, password: hashedPassword } });

  const token = generateToken({ id: user.id, email: user.email, name: user.name });
  return { user: { id: user.id, email: user.email, name: user.name }, token };
};

const login = async (email: string, password: string) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw { status: 401, message: "Invalid email or password" };
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw { status: 401, message: "Invalid email or password" };
  }

  const token = generateToken({ id: user.id, email: user.email, name: user.name });
  return { user: { id: user.id, email: user.email, name: user.name }, token };
};

export { register, login };
