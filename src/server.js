import pool from "./config/db.js";
import env from "./config/envConfig.js";
import app from "./app.js";

const connectServer = async () => {
  try {
    await pool.query("SELECT 1");
    console.log("Database connected successfully");
    app.listen(env.port, () => console.log(`server run on port ${env.port}`));
  } catch (err) {
    console.error("Database connection failed");
    process.exit(1);
  }
};
connectServer();
