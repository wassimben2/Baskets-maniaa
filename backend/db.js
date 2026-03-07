import { config } from "dotenv";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import postgres from "postgres";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

config({ path: join(__dirname, "..", ".env") });

console.log("DATABASE_URL loaded:", process.env.DATABASE_URL ? "yes" : "no");

const sql = postgres(process.env.DATABASE_URL, {
  // Supabase pooler (port 6543) requires disabling prepared statements.
  prepare: false,
  ssl: "require",
});

export default sql;
