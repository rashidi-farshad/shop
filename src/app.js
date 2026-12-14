import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";
import notFoundHandler from "./middlewares/notFoundHandler.js";
import errorHandler from "./middlewares/errorHandler.js";
import authRoutes from "./modules/auth/auth.routes.js";
const app = express();

//* security
app.use(helmet());

//* cors
app.use(cors());

//* cookie parser
app.use(cookieParser());

//* body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//* routes
app.use("/auth", authRoutes);

//* not found error handler
app.use(notFoundHandler);

//* global error handler
app.use(errorHandler);

export default app;
