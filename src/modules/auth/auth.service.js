import * as auth from "./auth.repository.js";
import AppError from "../../utils/AppError.js";
import env from "../../config/envConfig.js";
import argon2 from "argon2";
import {
  generateAccessToken,
  generateRefreshToken,
} from "../../utils/generateToken.js";
import jwt from "jsonwebtoken";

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

export const login = async (data) => {
  const { identifier, password } = data;

  const user = await auth.findUserByEmailOrPhone(identifier);
  if (!user) {
    throw new AppError("Invalid email/phone or password", 401);
  }

  const isPasswordMatch = await argon2.verify(user.password_hash, password);
  if (!isPasswordMatch) {
    throw new AppError("Invalid email/phone or password", 401);
  }

  const accessToken = generateAccessToken(user.id);
  const refreshToken = generateRefreshToken(user.id);

  const hashedRefreshToken = await argon2.hash(refreshToken);
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  await auth.saveRefreshToken(user.id, hashedRefreshToken, expiresAt);

  const { password_hash, ...safeUser } = user;

  return {
    user: safeUser,
    accessToken,
    refreshToken,
  };
};

export const getMe = async (userId) => {
  const user = await auth.getUserById(userId);

  if (!user) {
    throw new AppError("User not found", 404);
  }

  return user;
};

export const refresh = async (refreshToken) => {
  if (!refreshToken) {
    throw new AppError("Refresh token not found", 401);
  }

  let decoded;

  try {
    decoded = jwt.verify(refreshToken, env.jwtRefreshToken);
  } catch {
    throw new AppError("Invalid or expired refresh token", 401);
  }

  const storedToken = await auth.findRefreshToken(decoded.id);
  if (!storedToken) {
    throw new AppError("Refresh token not found", 401);
  }

  if (new Date(storedToken.expires_at) < new Date()) {
    throw new AppError("Refresh token expired", 401);
  }

  const isRefreshTokenMatch = await argon2.verify(
    storedToken.token_hash,
    refreshToken,
  );

  if (!isRefreshTokenMatch) {
    throw new AppError("Invalid refresh token", 401);
  }

  const accessToken = generateAccessToken(decoded.id);
  const newRefreshToken = generateRefreshToken(decoded.id);

  const hashedRefreshToken = await argon2.hash(newRefreshToken);
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  await auth.saveRefreshToken(decoded.id, hashedRefreshToken, expiresAt);

  return {
    accessToken,
    refreshToken: newRefreshToken,
  };
};

export const logOut = async (userId) => {
  await auth.deleteRefreshToken(userId);
};
