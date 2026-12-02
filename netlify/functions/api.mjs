/* REST API порталу (Node.js, Netlify Functions).
   Маршрути:
     GET  /api/places          — усі туристичні місця
     GET  /api/news            — новини (?q=пошук&cat=категорія&limit=N)
     GET  /api/news/:id        — одна новина
     GET  /api/stats           — кількість записів у таблицях
     POST /api/messages        — зберегти повідомлення з форми зворотнього зв'язку
*/
import { db } from "../../db/db.mjs";

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
  });

const NEWS_SELECT = `
  SELECT n.id, to_char(n.published_on, 'YYYY-MM-DD') AS date, n.category, n.title,
         n.short_text AS short, n.body, n.is_top AS top,
         p.id AS place_id, p.name AS place_name, p.image AS place_image
  FROM news n JOIN places p ON p.id = n.place_id`;

async function getPlaces() {
  const { rows } = await (await db()).query(
    "SELECT id, name, city, region, category, image, description FROM places ORDER BY name");
  return json(rows);
}

async function getNews(url) {
  const q = url.searchParams.get("q")?.trim() || null;
  const cat = url.searchParams.get("cat") || null;
  const top = url.searchParams.get("top") === "1";
  const limit = Math.min(parseInt(url.searchParams.get("limit") || "100", 10) || 100, 100);
  const { rows } = await (await db()).query(
    `${NEWS_SELECT}
     WHERE ($1::text IS NULL OR n.title ILIKE '%' || $1 || '%' OR n.short_text ILIKE '%' || $1 || '%' OR n.body ILIKE '%' || $1 || '%')
       AND ($2::text IS NULL OR n.category = $2)
       AND ($3::boolean = FALSE OR n.is_top)
     ORDER BY n.published_on DESC, n.id DESC
     LIMIT $4`,
    [q, cat, top, limit]
  );
  return json(rows);
}

async function getNewsItem(id) {
  if (!/^\d+$/.test(id)) return json({ error: "Некоректний ідентифікатор" }, 400);
  const { rows } = await (await db()).query(`${NEWS_SELECT} WHERE n.id = $1`, [id]);
  return rows.length ? json(rows[0]) : json({ error: "Новину не знайдено" }, 404);
}

async function getStats() {
  const { rows } = await (await db()).query(`
    SELECT (SELECT COUNT(*) FROM places)::int   AS places,
           (SELECT COUNT(*) FROM news)::int     AS news,
           (SELECT COUNT(*) FROM messages)::int AS messages`);
  return json(rows[0]);
}

function validateMessage(b) {
  const errors = {};
  const name = String(b.name ?? "").trim();
  const email = String(b.email ?? "").trim();
  const message = String(b.message ?? "").trim();
  const tripDate = b.tripDate ? String(b.tripDate) : null;
  if (name.length < 2 || name.length > 100) errors.name = "Вкажіть ім'я (від 2 до 100 символів)";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 150) errors.email = "Некоректна адреса e-mail";
  if (message.length < 10 || message.length > 3000) errors.message = "Повідомлення має містити від 10 до 3000 символів";
  if (tripDate && !/^\d{4}-\d{2}-\d{2}$/.test(tripDate)) errors.tripDate = "Некоректна дата";
  return { errors, value: { name, email, message, tripDate, place: String(b.place ?? "").slice(0, 200) || null } };
}

async function postMessage(req) {
  let body;
  try { body = await req.json(); } catch { return json({ error: "Очікується JSON" }, 400); }
  const { errors, value } = validateMessage(body);
  if (Object.keys(errors).length) return json({ error: "Помилка перевірки даних", errors }, 422);
  const { rows } = await (await db()).query(
    `INSERT INTO messages (name, email, place, trip_date, message) VALUES ($1, $2, $3, $4, $5)
     RETURNING id, to_char(created_at, 'YYYY-MM-DD HH24:MI') AS created_at`,
    [value.name, value.email, value.place, value.tripDate, value.message]
  );
  return json({ ok: true, ...rows[0] }, 201);
}

export default async function handler(req) {
  const url = new URL(req.url);
  const path = url.pathname.replace(/^\/api/, "").replace(/\/+$/, "") || "/";
  try {
    if (req.method === "GET" && path === "/places") return await getPlaces();
    if (req.method === "GET" && path === "/news") return await getNews(url);
    if (req.method === "GET" && path.startsWith("/news/")) return await getNewsItem(path.slice(6));
    if (req.method === "GET" && path === "/stats") return await getStats();
    if (req.method === "POST" && path === "/messages") return await postMessage(req);
    return json({ error: "Маршрут не знайдено" }, 404);
  } catch (e) {
    console.error(e);
    return json({ error: "Помилка сервера або бази даних" }, 500);
  }
}

// Netlify: функція обслуговує всі адреси /api/*
export const config = { path: "/api/*" };
