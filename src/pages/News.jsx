import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Container, Form, Modal, Button } from "react-bootstrap";
import { useApi, fmtDate } from "../api.js";
import NewsCard from "../components/NewsCard.jsx";
import Status from "../components/Status.jsx";

const NEWS_CATEGORIES = ["Поради", "Маршрути", "Міста", "Природа"];

export default function News() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");
  const [cat, setCat] = useState("");

  // Пошук виконується на сервері (SQL ILIKE) із затримкою 300 мс після введення
  useEffect(() => { const t = setTimeout(() => setDebounced(query.trim()), 300); return () => clearTimeout(t); }, [query]);
  const params = new URLSearchParams();
  if (debounced) params.set("q", debounced);
  if (cat) params.set("cat", cat);
  const list = useApi(`/news?${params}`);
  const item = useApi(id ? `/news/${id}` : null);

  return (
    <>
      <section className="page-hero light">
        <Container><h1>Новини</h1><p>Маршрути, поради та цікаві матеріали про подорожі Україною. Знайдено матеріалів: <strong>{list.data?.length ?? "…"}</strong>.</p></Container>
      </section>
      <section className="section pt-4">
        <Container>
          <div className="news-toolbar">
            <Form.Control type="search" placeholder="Пошук новин…" aria-label="Пошук" value={query} onChange={(e) => setQuery(e.target.value)} />
            <Form.Select aria-label="Категорія" value={cat} onChange={(e) => setCat(e.target.value)}>
              <option value="">Усі категорії</option>
              {NEWS_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </Form.Select>
          </div>
          <Status {...list} />
          {list.data && (list.data.length
            ? <div className="news-grid">{list.data.map((n) => <NewsCard key={n.id} news={n} />)}</div>
            : <p className="text-muted mt-3">За вашим запитом нічого не знайдено.</p>)}
        </Container>
      </section>

      <Modal show={!!id} onHide={() => navigate("/news")} size="lg" centered scrollable>
        <Modal.Header closeButton><Modal.Title>{item.data?.title || "Новина"}</Modal.Title></Modal.Header>
        <Modal.Body>
          <Status loading={item.loading} error={item.error} />
          {item.data && (
            <>
              <img src={item.data.place_image} className="img-fluid rounded mb-3" alt={item.data.place_name} />
              <p className="text-muted small mb-2">{fmtDate(item.data.date)} · {item.data.category} · {item.data.place_name}</p>
              <p className="lead">{item.data.short}</p>
              <p>{item.data.body}</p>
            </>
          )}
        </Modal.Body>
        <Modal.Footer><Button onClick={() => navigate("/news")}>Закрити</Button></Modal.Footer>
      </Modal>
    </>
  );
}
