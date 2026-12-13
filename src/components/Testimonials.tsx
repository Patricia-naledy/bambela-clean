
import { Quote, Star } from "lucide-react";
import { testimonials } from "../data/siteData";

export default function Testimonials() {
  return (
    <section className="section reviews-section" id="reviews">
      <div className="container">
        <div className="center-heading">
          <div className="eyebrow">Testemunhos</div>
          <h2>Clientes satisfeitos. Resultados brilhantes.</h2>
        </div>

        <div className="reviews-grid">
          {testimonials.map((item) => (
            <article className="review-card" key={item.name}>
              <Quote className="quote-icon" size={30} />

              <div className="stars">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star
                    key={n}
                    size={16}
                    fill="currentColor"
                  />
                ))}
              </div>

              <p>“{item.quote}”</p>

              <strong>{item.name}</strong>
              <span>{item.role}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
