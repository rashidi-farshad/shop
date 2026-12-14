import AppError from "../utils/AppError.js";
import jwt from "jsonwebtoken";
import env from "../config/envConfig.js";

const authorization = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || authHeader.startsWith("Bearer ")) {
    throw new AppError("Unauthorized", 401);
  }

  const token = authHeader.split(" ")[1];

  const decoded = jwt.verify(token, env.jwtAccessToken);

  req.user = decoded;
  next();
};

export default authorization;
