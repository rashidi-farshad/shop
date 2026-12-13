import * as auth from "./auth.service.js";
import { successResponse } from "../../utils/sendResponses.js";

export const register = async (req, res) => {
  const { user, refreshToken, accessToken } = await auth.register(req.body);

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    sameSite: "lax",
  });

  return successResponse(res, { user, accessToken }, 201);
};
