import { errorResponse } from "../utils/sendResponses.js";

const errorHandler = (err, req, res, next) => {
  console.error(err);

  const statusCode = err.status || err.statusCode || 500;
  const message = statusCode === 500 ? "Internal server error" : err.message;

  return errorResponse(res, message, statusCode);
};

export default errorHandler;
