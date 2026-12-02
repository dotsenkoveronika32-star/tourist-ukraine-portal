import { useState } from "react";
import { Container, Row, Col, Form, Button, Alert } from "react-bootstrap";
import { useApi, apiPost } from "../api.js";

const EMPTY = { name: "", email: "", place: "", tripDate: "", message: "" };
const RULES = {
  name: (v) => v.trim().length >= 2 || "Вкажіть ім'я (щонайменше 2 символи)",
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || "Некоректна адреса e-mail",
  message: (v) => v.trim().length >= 10 || "Повідомлення має містити щонайменше 10 символів"
};
const MAP_SRC = "https://maps.google.com/maps?q=" + encodeURIComponent("проспект Віталія Грицаєнка 24, Полтава") + "&z=15&hl=uk&output=embed";

export default function Contacts() {
  const places = useApi("/places");
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ sending: false, done: null, error: null });

  const check = (name, value) => {
    const r = RULES[name]?.(value);
    return r === true || r === undefined ? null : r;
  };
  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: check(name, value) }));
  };
  const onBlur = (e) => setErrors((er) => ({ ...er, [e.target.name]: check(e.target.name, e.target.value) }));

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = Object.fromEntries(Object.keys(RULES).map((k) => [k, check(k, form[k])]));
    setErrors(found);
    if (Object.values(found).some(Boolean)) return;
    setStatus({ sending: true, done: null, error: null });
    try {
      const res = await apiPost("/messages", form);   // POST /api/messages → INSERT INTO messages
      setStatus({ sending: false, done: res, error: null });
      setForm(EMPTY);
    } catch (err) {
      if (err.details) setErrors(err.details);
      setStatus({ sending: false, done: null, error: err.message });
    }
  };

  const field = (name, label, props = {}) => (
    <Form.Group className="mb-3" controlId={name}>
      <Form.Label>{label}</Form.Label>
      <Form.Control name={name} value={form[name]} onChange={onChange} onBlur={onBlur}
        isInvalid={!!errors[name]} isValid={errors[name] === null && !!form[name]} {...props} />
      <Form.Control.Feedback type="invalid">{errors[name]}</Form.Control.Feedback>
    </Form.Group>
  );

  const today = new Date().toISOString().slice(0, 10);

  return (
    <>
      <section className="page-hero light">
        <Container><h1>Контакти</h1><p>Маєте питання чи пропозицію щодо нового місця? Напишіть нам — ми відповімо найближчим часом.</p></Container>
      </section>
      <section className="section pt-4">
        <Container>
          <Row className="g-4">
            <Col lg={5}>
              <div className="contact-card mb-4">
                <div className="ci"><span className="i">📍</span><div><strong>Адреса</strong><br />м. Полтава, просп. Віталія Грицаєнка, 24</div></div>
                <div className="ci"><span className="i">✉️</span><div><strong>E-mail</strong><br /><a href="mailto:info@example.com">info@example.com</a></div></div>
                <div className="ci mb-0"><span className="i">🕘</span><div><strong>Графік</strong><br />Пн–Пт, 9:00–18:00</div></div>
              </div>
              <div className="contact-card">
                <h2 className="h5 fw-bold mb-3">Форма зворотнього зв'язку</h2>
                {status.done ? (
                  <Alert variant="success" className="mb-0">
                    ✅ Дякуємо! Ваше повідомлення №{status.done.id} збережено {status.done.created_at}.
                    <div className="mt-2"><Button size="sm" variant="outline-success" onClick={() => setStatus({ sending: false, done: null, error: null })}>Написати ще</Button></div>
                  </Alert>
                ) : (
                  <Form noValidate onSubmit={onSubmit}>
                    {field("name", "Ім'я *", { autoComplete: "name" })}
                    {field("email", "E-mail *", { type: "email", autoComplete: "email" })}
                    <Row className="g-3 mb-3">
                      <Col sm={6}>
                        <Form.Group controlId="place">
                          <Form.Label>Місце</Form.Label>
                          <Form.Select name="place" value={form.place} onChange={onChange}>
                            <option value="">— не обрано —</option>
                            {places.data?.map((p) => <option key={p.id}>{p.name}</option>)}
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col sm={6}>
                        <Form.Group controlId="tripDate">
                          <Form.Label>Бажана дата поїздки</Form.Label>
                          <Form.Control type="date" name="tripDate" min={today} value={form.tripDate} onChange={onChange} />
                        </Form.Group>
                      </Col>
                    </Row>
                    {field("message", "Повідомлення *", { as: "textarea", rows: 4 })}
                    {status.error && <Alert variant="danger">{status.error}</Alert>}
                    <Button type="submit" className="px-4" disabled={status.sending}>{status.sending ? "Надсилання…" : "Надіслати"}</Button>
                  </Form>
                )}
              </div>
            </Col>
            <Col lg={7}>
              <div className="map-wrap"><iframe title="Карта Google" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={MAP_SRC} /></div>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}
