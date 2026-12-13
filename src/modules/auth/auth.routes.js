import express from "express";
import * as auth from "./auth.controller.js";
const router = express.Router();

router.post("/register", auth.register);

export default router;
