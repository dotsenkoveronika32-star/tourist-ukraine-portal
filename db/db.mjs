/* Підключення до бази даних PostgreSQL.
   • На Netlify: Netlify Database (пакет @netlify/database). Таблиці та початкові дані створюються
     міграціями з папки netlify/database/migrations під час розгортання.
   • Локально: будь-який PostgreSQL за адресою з DATABASE_URL; таблиці та дані створюються автоматично. */
import pg from "pg";
import { getDatabase } from "@netlify/database";
import { SCHEMA } from "./schema.mjs";
import { seedStatements } from "./seed.mjs";

let pool = null;
let managed = false;   // true — база Netlify, схемою керують міграції
let ready = null;

function getPool() {
  if (pool) return pool;
  if (process.env.NETLIFY_DB_URL || !process.env.DATABASE_URL) {
    pool = getDatabase().pool;           // рядок підключення Netlify задає сам (NETLIFY_DB_URL)
    managed = true;
  } else {
    const url = process.env.DATABASE_URL;
    const local = /@(localhost|127\.0\.0\.1)[:/]/.test(url);
    pool = new pg.Pool({ connectionString: url, ssl: local ? false : { rejectUnauthorized: false },
                         max: Number(process.env.PG_POOL_MAX) || 3 });
  }
  return pool;
}

async function initLocal(p) {
  const client = await p.connect();
  try {
    await client.query("SELECT pg_advisory_lock(727001)");
    await client.query(SCHEMA);
    for (const [text, params] of seedStatements()) await client.query(text, params);
  } finally {
    await client.query("SELECT pg_advisory_unlock(727001)").catch(() => {});
    client.release();
  }
}

/** Повертає пул з'єднань (для локальної БД при першому виклику створює таблиці й дані). */
export async function db() {
  const p = getPool();
  if (managed) return p;
  if (!ready) ready = initLocal(p).catch((e) => { ready = null; throw e; });
  await ready;
  return p;
}
