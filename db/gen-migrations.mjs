/* Генерує SQL-міграції для Netlify Database зі схеми (schema.mjs) та початкових даних (seed.mjs).
   Запуск: node db/gen-migrations.mjs */
import { writeFileSync, mkdirSync } from "node:fs";
import { SCHEMA } from "./schema.mjs";
import { seedStatements } from "./seed.mjs";

const DIR = new URL("../netlify/database/migrations/", import.meta.url);
mkdirSync(DIR, { recursive: true });

const lit = (v) => v === null || v === undefined ? "NULL"
  : typeof v === "boolean" ? (v ? "TRUE" : "FALSE")
  : typeof v === "number" ? String(v)
  : "'" + String(v).replace(/'/g, "''") + "'";

const inline = ([text, params]) =>
  text.replace(/\$(\d+)/g, (_, i) => lit(params[Number(i) - 1])).replace(/\s+\n\s+/g, "\n  ") + ";";

writeFileSync(new URL("0001_create_tables.sql", DIR), SCHEMA.trim() + "\n");
writeFileSync(new URL("0002_seed_data.sql", DIR),
  "-- Початкові дані: 12 туристичних місць і 12 новин\n" + seedStatements().map(inline).join("\n\n") + "\n");
console.log("Міграції створено в netlify/database/migrations/");
