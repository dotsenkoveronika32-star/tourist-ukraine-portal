import { useEffect, useMemo, useState } from "react";
import { Container, Modal, Button } from "react-bootstrap";
import { useApi, CATEGORIES } from "../api.js";
import Status from "../components/Status.jsx";

export default function Gallery() {
  const places = useApi("/places");
  const [cat, setCat] = useState("all");
  const [current, setCurrent] = useState(null); // індекс у відфільтрованому списку

  const list = useMemo(
    () => (places.data || []).filter((p) => cat === "all" || p.category === cat),
    [places.data, cat]
  );
  const step = (d) => setCurrent((i) => (i + d + list.length) % list.length);

  // Перегортання клавішами ← →
  useEffect(() => {
    if (current === null) return;
    const onKey = (e) => { if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const place = current !== null ? list[current] : null;

  return (
    <>
      <section className="page-hero light">
        <Container><h1>Галерея картинок</h1><p>Оберіть категорію та натисніть на зображення, щоб переглянути опис місця. Перегортати можна стрілками ← →.</p></Container>
      </section>
      <section className="section pt-4">
        <Container>
          <div className="filters">
            {Object.entries(CATEGORIES).map(([key, label]) => (
              <button key={key} className={`btn-filter${cat === key ? " active" : ""}`} onClick={() => setCat(key)}>{label}</button>
            ))}
          </div>
          <Status {...places} />
          <div className="gallery-grid">
            {list.map((p, i) => (
              <figure className="gallery-item m-0" key={p.id} onClick={() => setCurrent(i)}>
                <img src={p.image} alt={p.name} loading="lazy" />
                <figcaption className="cap">{p.name}<small>{p.city}</small></figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <Modal show={!!place} onHide={() => setCurrent(null)} size="lg" centered className="lightbox">
        {place && (
          <>
            <Modal.Header closeButton><Modal.Title>{place.name}</Modal.Title></Modal.Header>
            <img src={place.image} alt={place.name} className="w-100" />
            <Modal.Body><strong>{place.city}, {place.region}</strong><br />{place.description}</Modal.Body>
            <Modal.Footer className="justify-content-between">
              <Button variant="outline-primary" size="sm" onClick={() => step(-1)}>← Попереднє</Button>
              <Button variant="outline-primary" size="sm" onClick={() => step(1)}>Наступне →</Button>
            </Modal.Footer>
          </>
        )}
      </Modal>
    </>
  );
}
