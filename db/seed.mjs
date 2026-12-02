/* Інструкції заповнення таблиць початковими даними (ідемпотентні: ON CONFLICT DO NOTHING). */
import { PLACES, NEWS } from "./seed-data.mjs";

export function seedStatements() {
  const out = [];
  for (const p of PLACES) {
    out.push([
      `INSERT INTO places (id, name, city, region, category, image, description)
       VALUES ($1, $2, $3, $4, $5, $6, $7) ON CONFLICT (id) DO NOTHING`,
      [p.id, p.name, p.city, p.region, p.cat, p.img, p.text]
    ]);
  }
  for (const n of NEWS) {
    out.push([
      `INSERT INTO news (id, published_on, category, place_id, title, short_text, body, is_top)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) ON CONFLICT (id) DO NOTHING`,
      [n.id, n.date, n.cat, n.place, n.title, n.short, n.body, !!n.top]
    ]);
  }
  // лічильник SERIAL має продовжуватися після вставлених вручну id
  out.push([`SELECT setval('news_id_seq', GREATEST((SELECT MAX(id) FROM news), 1))`, []]);
  return out;
}
