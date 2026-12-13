
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";

const links = [
  ["Início", "home"],
  ["Serviços", "services"],
  ["Sobre Nós", "about"],
  ["Avaliações", "reviews"],
  ["Perguntas Frequentes", "faq"],
  ["Contactos", "contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <button
          className="brand"
          onClick={() => goTo("home")}
          aria-label="Página inicial da Bambela Clean"
        >
          <span className="brand-mark">BC</span>
          <span>
            <strong>Bambela</strong>
            <small>Clean</small>
          </span>
        </button>

        <nav className={`desktop-nav ${open ? "mobile-open" : ""}`}>
          {links.map(([label, id]) => (
            <button key={id} onClick={() => goTo(id)}>
              {label}
            </button>
          ))}

          <button className="nav-cta" onClick={() => goTo("quote")}>
            <Phone size={16} /> Pedir Cotação
          </button>
        </nav>

        <button
          className="menu-button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
