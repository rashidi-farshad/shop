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

export const login = async (req, res) => {
  const { user, accessToken, refreshToken } = await auth.login(req.body);

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    sameSite: "lax",
  });

  return successResponse(res, { user, accessToken }, 200);
};

export const getMe = async (req, res) => {
  const user = await auth.getMe(req.user.id);

  return successResponse(res, user, 200);
};

export const refresh = async (req, res) => {
  const { accessToken, refreshToken } = await auth.refresh(
    req.cookies.refreshToken,
  );

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    sameSite: "lax",
  });

  successResponse(res, { accessToken }, 200);
};

export const logOut = async (req, res) => {
  await auth.logOut(req.user.id);

  res.clearCookie("refreshToken", {
    httpOnly: true,
    sameSite: "lax",
  });

  return successResponse(res, { message: "logout successfully" }, 200);
};
