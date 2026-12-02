import { Link } from "react-router-dom";
import { Container, Row, Col, Tabs, Tab, Accordion } from "react-bootstrap";

const REGIONS = [
  ["west", "Західна Україна", "Львів зі старовинною площею Ринок, замки «Золотої підкови», Карпати з Говерлою та озером Синевир, «Тунель кохання» на Рівненщині."],
  ["center", "Центр і Київ", "Києво-Печерська лавра та Софійський собор у Києві, дендропарк «Софіївка» в Умані."],
  ["podillia", "Поділля і Буковина", "Кам'янець-Подільська та Хотинська фортеці, Бакота і каньйон Дністра, ансамбль резиденції митрополитів у Чернівцях."],
  ["south", "Південь", "Одеса з Потьомкінськими сходами, Оперним театром і морським узбережжям. Перед поїздкою перевіряйте безпекову ситуацію."]
];

export default function About() {
  return (
    <>
      <section className="page-hero about-hero">
        <Container><h1>Про сайт</h1><p>«Туристична Україна» — інформаційний портал, який допомагає обрати місце для подорожі та спланувати поїздку.</p></Container>
      </section>
      <section className="section">
        <Container>
          <Row className="g-5 align-items-center">
            <Col lg={6}>
              <h2 className="section-title">Наша мета</h2>
              <p>Ми збираємо в одному місці інформацію про найвідоміші туристичні об'єкти України: історію, розташування, поради щодо відвідування та ідеї маршрутів. Портал розрахований на студентів, родини, організаторів екскурсій і всіх, хто хоче краще пізнати свою країну.</p>
              <ul>
                <li>актуальні новини та поради з бази даних;</li>
                <li>галерея пам'яток із фільтрацією за категоріями;</li>
                <li>форма зворотнього зв'язку, повідомлення з якої зберігаються в БД;</li>
                <li>адаптивний дизайн для телефона, планшета й комп'ютера.</li>
              </ul>
            </Col>
            <Col lg={6}><img src="/img/kamianets.svg" className="img-fluid rounded-4 shadow" alt="Кам'янець-Подільська фортеця" /></Col>
          </Row>
        </Container>
      </section>
      <section className="section bg-white">
        <Container>
          <h2 className="section-title">Регіони</h2>
          <p className="section-lead">Короткий огляд основних туристичних регіонів.</p>
          <Tabs defaultActiveKey="west" className="mb-3">
            {REGIONS.map(([key, title, text]) => <Tab eventKey={key} title={title} key={key}><p className="p-2">{text}</p></Tab>)}
          </Tabs>
        </Container>
      </section>
      <section className="section">
        <Container>
          <h2 className="section-title">Часті запитання</h2>
          <Accordion defaultActiveKey="0" className="mt-4" id="faq">
            <Accordion.Item eventKey="0">
              <Accordion.Header>Звідки береться інформація на порталі?</Accordion.Header>
              <Accordion.Body>Матеріали готуються на основі відкритих джерел: офіційних сайтів заповідників, музеїв і національних парків. Дані зберігаються в базі даних PostgreSQL і завантажуються через REST API. Перед поїздкою радимо перевіряти режим роботи на сайті об'єкта.</Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="1">
              <Accordion.Header>Чи можна запропонувати місце для публікації?</Accordion.Header>
              <Accordion.Body>Так! Скористайтеся формою на сторінці <Link to="/contacts">«Контакти»</Link> й опишіть місце, яке варто додати.</Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="2">
              <Accordion.Header>Чи безпечно зараз подорожувати Україною?</Accordion.Header>
              <Accordion.Body>Ситуація відрізняється залежно від регіону. Стежте за офіційними повідомленнями, встановіть застосунок повітряних тривог і знайте, де найближче укриття.</Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="3">
              <Accordion.Header>Хто розробив портал?</Accordion.Header>
              <Accordion.Body>Портал створила студентка групи Д3ТН Доценко Вероніка Олегівна як навчальний проєкт з дисципліни «Web-програмування». Технології: React, Bootstrap 5, Sass, Node.js (Netlify Functions) та PostgreSQL.</Accordion.Body>
            </Accordion.Item>
          </Accordion>
        </Container>
      </section>
    </>
  );
}
