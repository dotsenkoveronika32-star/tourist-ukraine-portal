import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Navbar, Nav, Container } from "react-bootstrap";

const LINKS = [
  ["/", "Головна"], ["/about", "Про сайт"], ["/gallery", "Галерея"], ["/news", "Новини"], ["/contacts", "Контакти"]
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`}>
      <Navbar expand="lg" expanded={expanded} onToggle={setExpanded}>
        <Container>
          <Link className="brand" to="/" onClick={() => setExpanded(false)}>
            <img src="/img/logo.svg" alt="Логотип порталу" />
            <span>
              <span className="brand-title d-block">Туристична Україна</span>
              <span className="brand-sub">Найвідоміші туристичні місця України</span>
            </span>
          </Link>
          <Navbar.Toggle aria-controls="mainNav" aria-label="Меню" />
          <Navbar.Collapse id="mainNav">
            <Nav className="ms-auto">
              {LINKS.map(([to, label]) => (
                <Nav.Link as={NavLink} key={to} to={to} end={to === "/"} onClick={() => setExpanded(false)}>
                  {label}
                </Nav.Link>
              ))}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
}
