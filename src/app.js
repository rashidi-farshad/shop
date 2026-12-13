import express from "express";
import helmet from "helmet";
import cors from "cors";
import notFoundHandler from "./middlewares/notFoundHandler.js";
import errorHandler from "./middlewares/errorHandler.js";
const app = express();

//* security
app.use(helmet());

//* cors
app.use(cors());

//* body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//* routes
app.use("/api", () => console.log("test"));

//* not found error handler
app.use(notFoundHandler);

//* global error handler
app.use(errorHandler);

export default app;
