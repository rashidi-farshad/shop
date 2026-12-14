import express from "express";
import * as auth from "./auth.controller.js";
import validate from "../../middlewares/validate.js";
import { registerValidation, loginValidation } from "./auth.validation.js";
import authorization from "../../middlewares/authorization.js";
const router = express.Router();

router.post("/register", validate(registerValidation), auth.register);
router.post("/login", validate(loginValidation), auth.login);
router.get("/me", authorization, auth.getMe);
router.post("/refresh", auth.refresh);
router.post("/logout", authorization, auth.logOut);

export default router;
