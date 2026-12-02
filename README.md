# Туристична Україна — інформаційний портал

Контрольна робота з дисципліни «Web-програмування» (3 ступінь складності).
Тема: «Розробка інформаційного порталу «Найвідоміші туристичні місця України» на основі web-технологій».
Виконала: Доценко Вероніка Олегівна, група Д3ТН.

Сайт: https://tourist-ukraine-portal.netlify.app
Код: https://github.com/dotsenkoveronika32-star/tourist-ukraine-portal

## Технології

| Частина | Технології |
| --- | --- |
| Фронтенд | React 19, React Router, React-Bootstrap (Bootstrap 5), Sass, Flexbox, CSS Grid, медіазапити, Vite |
| Бекенд | Node.js (Netlify Functions), REST API |
| База даних | PostgreSQL (Netlify Database, пакет `@netlify/database`; локально — `pg`) |
| Хостинг | Netlify (безкоштовний план), код — GitHub |

## Структура

```
src/                 React-застосунок
  pages/             Home, About, Gallery, News, Contacts, NotFound
  components/        Header, Footer, NewsCard, Status, ToTop
  api.js             запити до REST API, хук useApi
  styles/style.scss  стилі (Sass)
netlify/functions/
  api.mjs            REST API на Node.js
netlify/database/migrations/
  0001_create_tables.sql   таблиці places, news, messages
  0002_seed_data.sql       початкові дані (12 місць, 12 новин)
db/
  schema.mjs         SQL-схема
  seed-data.mjs      початкові дані
  seed.mjs           SQL-інструкції заповнення
  gen-migrations.mjs генерація міграцій (npm run db:migrations)
  db.mjs             підключення до PostgreSQL
server/dev-server.mjs  локальний Node.js-сервер API для розробки
public/img/          SVG-ілюстрації
```

## REST API

| Метод | Адреса | Опис |
| --- | --- | --- |
| GET | /api/places | усі туристичні місця |
| GET | /api/news?q=&cat=&limit=&top=1 | новини з пошуком і фільтром |
| GET | /api/news/:id | одна новина |
| GET | /api/stats | кількість записів у таблицях |
| POST | /api/messages | зберегти повідомлення з форми |

На Netlify база створюється автоматично, а міграції застосовуються під час кожного розгортання. Локально таблиці створюються під час першого запиту до API.

## Локальний запуск

```bash
npm install
DATABASE_URL=postgres://user:pass@localhost:5432/db npm run dev:api   # API на порту 3001
npm run dev                                                          # фронтенд, http://localhost:5173
```

Або все разом через Netlify CLI: `npx netlify dev`.
