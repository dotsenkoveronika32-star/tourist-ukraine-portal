import { Link } from "react-router-dom";
import { Container } from "react-bootstrap";

export default function NotFound() {
  return (
    <section className="section">
      <Container className="text-center">
        <h1 className="display-4 fw-bold">404</h1>
        <p className="lead">Такої сторінки не існує.</p>
        <Link to="/" className="btn btn-primary">На головну</Link>
      </Container>
    </section>
  );
}
