import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import md5 from "md5";
import dotenv from "dotenv";
import { GraphQLError } from "graphql";

dotenv.config();

const SALT_ROUNDS = 12;
const JWT_SECRET = process.env.JWT_SECRET || "dev-secret-change-me";
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";

export const passwordEncrypt = async (password) => {
  return await bcrypt.hash(password, SALT_ROUNDS);
};

export const checkPassword = async (plainTextPassword, hashedPassword) => {
  return await bcrypt.compare(plainTextPassword, hashedPassword);
};

export const generateJWT = async (user) => {
  return jwt.sign(
    { id: user._id.toString(), username: user.username },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN },
  );
};

export const validateJWT = (token) => {
  return jwt.verify(token, JWT_SECRET);
};

export const getUser = async (rawToken) => {
  if (!rawToken) return null;
  const token = rawToken.startsWith("Bearer ")
    ? rawToken.slice(7).trim()
    : rawToken.trim();
  if (!token) return null;
  try {
    return validateJWT(token);
  } catch (e) {
    return null;
  }
};

export const gravatar = (email) => {
  const hash = md5(email.trim().toLowerCase());
  return `https://www.gravatar.com/avatar/${hash}.jpg?d=identicon`;
};

export const requireAuth = (user) => {
  if (!user || !user.id) {
    throw new GraphQLError("Authentication required", {
      extensions: { code: "UNAUTHENTICATED", http: { status: 401 } },
    });
  }
  return user;
};

export const forbidden = (message = "Forbidden") => {
  throw new GraphQLError(message, {
    extensions: { code: "FORBIDDEN", http: { status: 403 } },
  });
};

export const badRequest = (message) => {
  throw new GraphQLError(message, {
    extensions: { code: "BAD_USER_INPUT", http: { status: 400 } },
  });
};
