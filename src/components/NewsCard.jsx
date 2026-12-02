import { Link } from "react-router-dom";
import { Badge } from "react-bootstrap";
import { fmtDate } from "../api.js";

export default function NewsCard({ news, index }) {
  return (
    <article className="news-card">
      {index !== undefined && <span className="num">{index + 1}</span>}
      <div className="thumb"><img src={news.place_image} alt={news.place_name} loading="lazy" /></div>
      <div className="body">
        <div className="meta"><span>{fmtDate(news.date)}</span><Badge bg="light" text="dark">{news.category}</Badge></div>
        <h3>{news.title}</h3>
        <p>{news.short}</p>
        <Link className="btn btn-sm btn-outline-primary align-self-start" to={`/news/${news.id}`}>Читати далі →</Link>
      </div>
    </article>
  );
}
