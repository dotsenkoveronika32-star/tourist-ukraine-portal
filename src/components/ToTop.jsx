import { useEffect, useState } from "react";

export default function ToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button id="toTop" className={show ? "show" : ""} aria-label="Вгору"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑</button>
  );
}
