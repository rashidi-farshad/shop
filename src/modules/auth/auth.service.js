import * as auth from "./auth.repository.js";
import AppError from "../../utils/AppError.js";
import argon2 from "argon2";

export const register = async (data) => {
  const { firstName, lastName, email, password, phone } = data;

  const isDublicateUser = await auth.isUserExists(email, phone);
  if (isDublicateUser) {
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

  return user;
};
