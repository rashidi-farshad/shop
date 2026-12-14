import express from "express";
import * as auth from "./auth.controller.js";
import validate from "../../middlewares/validate.js";
import { registerValidation } from "./auth.validation.js";
const router = express.Router();

router.post("/register", validate(registerValidation), auth.register);
router.post("/login", auth.login);

export default router;
