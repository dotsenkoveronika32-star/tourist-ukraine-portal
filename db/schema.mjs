/* SQL-схема бази даних. Виконується автоматично під час першого звернення до API. */
export const SCHEMA = `
-- Схема бази даних порталу «Найвідоміші туристичні місця України» (PostgreSQL)

-- Туристичні місця
CREATE TABLE IF NOT EXISTS places (
  id          VARCHAR(40)  PRIMARY KEY,          -- короткий код, напр. 'lavra'
  name        VARCHAR(200) NOT NULL,
  city        VARCHAR(100),
  region      VARCHAR(150),
  category    VARCHAR(20)  NOT NULL CHECK (category IN ('castles', 'temples', 'nature', 'cities')),
  image       VARCHAR(200),
  description TEXT
);

-- Новини (кожна прив'язана до місця)
CREATE TABLE IF NOT EXISTS news (
  id           SERIAL       PRIMARY KEY,
  published_on DATE         NOT NULL,
  category     VARCHAR(50)  NOT NULL,
  place_id     VARCHAR(40)  NOT NULL REFERENCES places(id),
  title        VARCHAR(300) NOT NULL,
  short_text   TEXT         NOT NULL,
  body         TEXT         NOT NULL,
  is_top       BOOLEAN      NOT NULL DEFAULT FALSE   -- показувати у слайдері
);
CREATE INDEX IF NOT EXISTS news_published_idx ON news (published_on DESC);

-- Повідомлення з форми зворотнього зв'язку
CREATE TABLE IF NOT EXISTS messages (
  id         SERIAL       PRIMARY KEY,
  name       VARCHAR(100) NOT NULL,
  email      VARCHAR(150) NOT NULL,
  place      VARCHAR(200),
  trip_date  DATE,
  message    TEXT         NOT NULL,
  created_at TIMESTAMPTZ  NOT NULL DEFAULT now()
);
`;
