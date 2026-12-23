import "dotenv/config";
import { readdirSync } from "node:fs";
import { Pool } from "pg";
import { defineConfig } from "kysely-ctl";

const migrationFolder = "migrations";

// Migrations run in filename order, so each one is prefixed with the next
// two-digit number: 01_create_rooms_table.ts, 02_..., 03_...
function getNextMigrationPrefix() {
  const numbers = readdirSync(migrationFolder)
    .map((file) => Number.parseInt(file, 10))
    .filter((n) => !Number.isNaN(n));
  const next = Math.max(0, ...numbers) + 1;
  return `${String(next).padStart(2, "0")}_`;
}

export default defineConfig({
  dialect: "pg",
  dialectConfig: {
    pool: new Pool({ connectionString: process.env.DATABASE_URL }),
  },
  migrations: {
    migrationFolder,
    getMigrationPrefix: getNextMigrationPrefix,
  },
});
