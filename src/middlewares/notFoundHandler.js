import { errorResponse } from "../utils/sendResponses.js";

const notFoundHandler = (req, res, next) => {
  return errorResponse(res, `Route ${req.path} not found!`, 404);
};

export default notFoundHandler;
