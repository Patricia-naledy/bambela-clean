
import { Instagram, MessageCircle, ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <div className="brand-mark">BC</div>
          <h3>Bambela Clean</h3>
          <p>Uma Limpeza Impecável.</p>
        </div>

        <div>
          <h4>Quick links</h4>
          <button
            onClick={() =>
              document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Services
          </button>

          <button
            onClick={() =>
              document.getElementById("faq")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            FAQs
          </button>

          <button
            onClick={() =>
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Contact
          </button>
        </div>

        <div>
          <h4>Follow us</h4>
          <div className="socials">
            <a
              href="https://www.instagram.com/bambelaclean/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <Instagram />
            </a>

            <a
              href="https://wa.me/258823982144"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
            >
              <MessageCircle />
            </a>
          </div>
        </div>

        <button
          className="back-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          Back to top <ArrowUp size={17} />
        </button>
      </div>

      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} Bambela Clean. All rights reserved.
        </span>
        <span>Limpeza profissional</span>
      </div>
    </footer>
  );
}
