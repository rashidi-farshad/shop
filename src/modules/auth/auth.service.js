import * as auth from "./auth.repository.js";
import AppError from "../../utils/AppError.js";
import argon2 from "argon2";
import {
  generateAccessToken,
  generateRefreshToken,
} from "../../utils/generateToken.js";

export const register = async (data) => {
  const { firstName, lastName, email, password, phone } = data;

  const isDuplicateUser = await auth.isUserExists(email, phone);
  if (isDuplicateUser) {
    throw new AppError("user already exists", 409);
  }

  const hashedPassword = await argon2.hash(password);

  const user = await auth.create({
    firstName,
    lastName,
    email,
    password: hashedPassword,
    phone,
  });

  const accessToken = generateAccessToken(user.id);
  const refreshToken = generateRefreshToken(user.id);

  const hashedRefreshToken = await argon2.hash(refreshToken);
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  await auth.saveRefreshToken(user.id, hashedRefreshToken, expiresAt);

  return {
    user,
    accessToken,
    refreshToken,
  };
};
