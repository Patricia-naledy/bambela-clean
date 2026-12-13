
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "../data/siteData";

export default function FAQ() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <section className="section faq-section" id="faq">
      <div className="container faq-grid">
        <div className="faq-image">
          <img
            src="/images/faq-cleaning.JPG"
            alt="Serviço profissional de limpeza da Bambela Clean"
          />
        </div>

        <div>
          <div className="eyebrow">Perguntas e Respostas</div>
          <h2>Perguntas Frequentes</h2>

          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div
                className={`faq-item ${active === index ? "active" : ""}`}
                key={faq.question}
              >
                <button
                  onClick={() =>
                    setActive(active === index ? null : index)
                  }
                >
                  <span>{faq.question}</span>
                  <ChevronDown size={19} />
                </button>

                {active === index && <p>{faq.answer}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
