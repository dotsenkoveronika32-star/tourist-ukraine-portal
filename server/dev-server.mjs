/* Локальний Node.js-сервер для розробки: запускає той самий обробник API, що й на Netlify.
   Запуск: DATABASE_URL=postgres://... npm run dev:api   (порт 3001)
   Фронтенд (npm run dev) передає запити /api/* сюди через проксі Vite. */
import http from "node:http";
import handler from "../netlify/functions/api.mjs";

const PORT = process.env.PORT || 3001;

http.createServer(async (req, res) => {
  const chunks = [];
  for await (const c of req) chunks.push(c);
  const request = new Request(`http://localhost:${PORT}${req.url}`, {
    method: req.method,
    headers: req.headers,
    body: ["GET", "HEAD"].includes(req.method) ? undefined : Buffer.concat(chunks)
  });
  const response = await handler(request);
  res.writeHead(response.status, Object.fromEntries(response.headers));
  res.end(Buffer.from(await response.arrayBuffer()));
}).listen(PORT, () => console.log(`API: http://localhost:${PORT}/api`));
