import { Spinner, Alert } from "react-bootstrap";

/** Показує індикатор завантаження або повідомлення про помилку запиту до API */
export default function Status({ loading, error }) {
  if (loading) return <div className="text-center py-5"><Spinner animation="border" variant="primary" role="status" /><div className="mt-2 text-muted">Завантаження даних…</div></div>;
  if (error) return <Alert variant="danger">Не вдалося завантажити дані з сервера. Спробуйте оновити сторінку.</Alert>;
  return null;
}
