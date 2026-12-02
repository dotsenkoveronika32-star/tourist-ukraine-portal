import { Link } from "react-router-dom";
import { Carousel, Container, Row, Col, Badge } from "react-bootstrap";
import { useApi } from "../api.js";
import NewsCard from "../components/NewsCard.jsx";
import Status from "../components/Status.jsx";

const FEATURES = [
  ["🏰", "Замки і фортеці", "Від Кам'янця-Подільського до «Золотої підкови Львівщини»."],
  ["⛰️", "Карпати", "Гірські маршрути, озера та полонини в будь-яку пору року."],
  ["⛪", "Спадщина ЮНЕСКО", "Лавра, Софія Київська, Львів, Чернівці та інші."],
  ["🌿", "Природа", "Каньйони Дністра, дендропарки і національні парки."]
];

export default function Home() {
  const slides = useApi("/news?top=1&limit=5");
  const news = useApi("/news?limit=10");
  const stats = useApi("/stats");

  return (
    <>
      <section className="hero">
        {slides.data ? (
          <Carousel fade interval={5000} pause="hover">
            {slides.data.map((n) => (
              <Carousel.Item key={n.id}>
                <img src={n.place_image} alt={n.place_name} />
                <Carousel.Caption>
                  <Badge bg="warning" text="dark" className="badge-cat mb-2">{n.place_name}</Badge>
                  <h2>{n.title}</h2>
                  <p>{n.short}</p>
                  <Link to={`/news/${n.id}`} className="btn btn-warning fw-semibold">Детальніше</Link>
                </Carousel.Caption>
              </Carousel.Item>
            ))}
          </Carousel>
        ) : <div className="hero-placeholder"><Status {...slides} /></div>}
      </section>

      <section className="section">
        <Container>
          <h2 className="section-title">10 головних новин</h2>
          <p className="section-lead">Найсвіжіші матеріали порталу з бази даних: маршрути, поради мандрівникам та розповіді про пам'ятки.</p>
          <Status {...news} />
          {news.data && (
            <div className="news-grid home">
              {news.data.map((n, i) => <NewsCard key={n.id} news={n} index={i} />)}
            </div>
          )}
          <div className="text-center mt-4"><Link to="/news" className="btn btn-primary btn-lg px-4">Усі новини</Link></div>
        </Container>
      </section>

      <section className="section stats">
        <Container>
          <Row className="g-4">
            <Col xs={6} md={3} className="stat"><div className="n">{stats.data?.places ?? "…"}</div>місць у базі даних</Col>
            <Col xs={6} md={3} className="stat"><div className="n">{stats.data?.news ?? "…"}</div>новин у базі даних</Col>
            <Col xs={6} md={3} className="stat"><div className="n">2061</div>м — висота Говерли</Col>
            <Col xs={6} md={3} className="stat"><div className="n">{stats.data?.messages ?? "…"}</div>повідомлень від читачів</Col>
          </Row>
        </Container>
      </section>

      <section className="section">
        <Container>
          <h2 className="section-title">Чому варто подорожувати Україною</h2>
          <div className="features mt-4">
            {FEATURES.map(([ico, title, text]) => (
              <div className="feature" key={title}><div className="ico">{ico}</div><h4>{title}</h4><p>{text}</p></div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
