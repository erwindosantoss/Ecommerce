import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

export const pool = new Pool({
  user: "postgres",
  password: "postgres",
  host: "postgres-auth",
  port: 5432,
  database: "auth_db",
});
