import jwt from "jsonwebtoken";
import env from "../config/envConfig.js";

export const generateAccessToken = (userId) => {
  const token = jwt.sign({ id: userId }, env.jwtAccessToken, {
    expiresIn: "5m",
  });
  return token;
};

export const generateRefreshToken = (userId) => {
  const token = jwt.sign({ id: userId }, env.jwtRefreshToken, {
    expiresIn: "7d",
  });
  return token;
};
