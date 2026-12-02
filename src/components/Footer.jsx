import { Link } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";

export default function Footer() {
  return (
    <footer className="site-footer">
      <Container>
        <Row className="g-4">
          <Col lg={4} md={6}>
            <h5><span className="flag" /> Туристична Україна</h5>
            <p>Інформаційний портал про найвідоміші туристичні місця України: замки, храми, природні перлини та історичні міста.</p>
          </Col>
          <Col lg={2} md={6} xs={6}>
            <h5>Розділи</h5>
            <ul>
              <li><Link to="/">Головна</Link></li>
              <li><Link to="/about">Про сайт</Link></li>
              <li><Link to="/gallery">Галерея</Link></li>
              <li><Link to="/news">Новини</Link></li>
              <li><Link to="/contacts">Контакти</Link></li>
            </ul>
          </Col>
          <Col lg={3} md={6} xs={6}>
            <h5>Напрямки</h5>
            <ul>
              <li><Link to="/gallery">Замки та фортеці</Link></li>
              <li><Link to="/gallery">Карпати</Link></li>
              <li><Link to="/gallery">Поділля</Link></li>
              <li><Link to="/gallery">Міста</Link></li>
            </ul>
          </Col>
          <Col lg={3} md={6}>
            <h5>Контакти</h5>
            <ul>
              <li>м. Полтава, просп. Віталія Грицаєнка, 24</li>
              <li><a href="mailto:info@example.com">info@example.com</a></li>
              <li><Link to="/contacts">Написати нам →</Link></li>
            </ul>
          </Col>
        </Row>
        <div className="copy d-flex flex-wrap justify-content-between gap-2">
          <span>© 2026 Туристична Україна. Навчальний проєкт з дисципліни «Web-програмування». Автор: Вероніка Доценко.</span>
          <span>React · Node.js · PostgreSQL</span>
        </div>
      </Container>
    </footer>
  );
}
