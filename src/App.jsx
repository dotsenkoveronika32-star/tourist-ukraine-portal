import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import ToTop from "./components/ToTop.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Gallery from "./pages/Gallery.jsx";
import News from "./pages/News.jsx";
import Contacts from "./pages/Contacts.jsx";
import NotFound from "./pages/NotFound.jsx";

const TITLES = { "/": "Головна", "/about": "Про сайт", "/gallery": "Галерея", "/news": "Новини", "/contacts": "Контакти" };

export default function App() {
  const { pathname } = useLocation();

  // Прокрутка вгору та заголовок вкладки при зміні сторінки
  useEffect(() => {
    window.scrollTo(0, 0);
    const key = "/" + (pathname.split("/")[1] || "");
    document.title = `${TITLES[key] || "Сторінку не знайдено"} — Туристична Україна`;
  }, [pathname]);

  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/news" element={<News />} />
          <Route path="/news/:id" element={<News />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <ToTop />
    </>
  );
}
