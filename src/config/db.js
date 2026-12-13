import { Pool } from "pg";
import env from "./envConfig.js";

const pool = new Pool({
  connectionString: env.dbUri,
});

pool.on("error", (err) => {
  console.error("unxepted Database Error", err);
});

export default pool;
