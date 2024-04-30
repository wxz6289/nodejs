import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import md5 from "md5";
import dotenv from "dotenv";
dotenv.config();

const saltRounds = 12;
const salt = await bcrypt.genSalt(saltRounds);

export const passwordEncrypt = async (password) => {
  return await bcrypt.hash(password, salt);
};

export const checkPassword = async (plainTextPassword, hashedPassword) => {
  return await bcrypt.compare(plainTextPassword, hashedPassword);
};

export const generateJWT = async (user) => {
  return await jwt.sign({ id: user._id }, process.env.JWT_SECRET);
};

export const validateJWT = async (token) => {
  return await jwt.verify(token, process.env.JWT_SECRET);
};

export const getUser = async (token) => {
  if (token) {
    console.log("token:", token);
    try {
      return await validateJWT(token);
    } catch (e) {
      // throw new Error("Session invalid");
    }
  }
  // throw new Error("No token");
};

export const gravatar = (email) => {
  const hash = md5(email);
  return `https://www.gravatar.com/avatar/${hash}.jpg?d=identicon`;
};

/*
const encryptResult = await passwordEncrypt('king321');
console.log(encryptResult);
const result = await checkPassword('king321', encryptResult);
console.log(result); */

/* console.log(process.env.JWT_SECRET)
const token = await generateJWT({ _id: "123" });
console.log(token);
const result2 = await validateJWT(token);
console.log(result2); */
