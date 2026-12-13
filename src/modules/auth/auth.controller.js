import * as auth from "./auth.service.js";
import { successResponse } from "../../utils/sendResponses.js";

export const register = async (req, res) => {
  const user = await auth.register(req.body);

  return successResponse(res, user, 201);
};
