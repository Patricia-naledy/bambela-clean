
import {
  Building2,
  Hammer,
  Home,
  Layers3,
  Plus,
  Sparkles,
} from "lucide-react";
import { services } from "../data/siteData";

const icons = {
  sparkles: Sparkles,
  layers: Layers3,
  home: Home,
  building: Building2,
  "hard-hat": Hammer,
  plus: Plus,
};

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <div className="section-heading">
          <div>
            <div className="eyebrow">O que fazemos?</div>
            <h2>Uma limpeza que se adapta ao seu espaço.</h2>
          </div>

          <p>
            Desde limpezas simples em residências até limpezas
            detalhadas de obras e edifícios, temos o serviço
            ideal para cada necessidade.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => {
            const Icon = icons[service.icon as keyof typeof icons];

            return (
              <article className="service-card" key={service.title}>
                <div className="service-icon">
                  <Icon size={23} />
                </div>

                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
