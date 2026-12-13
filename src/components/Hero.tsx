
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

export default function Hero() {
  const goToQuote = () => {
    document
      .getElementById("quote")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const goToServices = () => {
    document
      .getElementById("services")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="hero section" id="home">
      <div className="container hero-grid">

        {/* LADO ESQUERDO */}
        <div className="hero-copy">

          <div className="eyebrow">
            <Sparkles size={15} />
            Serviço profissional de limpeza
          </div>

          <h1>
            Uma Limpeza <span>Impecável.</span>
          </h1>

          <p className="hero-text">
            Confiável e cuidadosa, a Bambela Clean oferece serviços de limpeza
            para casas e instituições. Tornamos mais fácil desfrutar da
            frescura e do conforto do seu espaço, sem preocupações.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="button button-primary"
              onClick={goToQuote}
            >
              Solicitar Cotação
              <ArrowRight size={18} />
            </button>

            <button
              type="button"
              className="button button-light"
              onClick={goToServices}
            >
              Explorar Serviços
            </button>
          </div>

          <div className="trust-row">
            <span>
              <CheckCircle2 size={17} />
              Equipa profissional
            </span>

            <span>
              <CheckCircle2 size={17} />
              Agendamento flexível
            </span>

            <span>
              <CheckCircle2 size={17} />
              Casas e instituições
            </span>
          </div>

        </div>

        {/* LADO DIREITO */}
        <div className="hero-visual">

          <div className="hero-image">
            <img
              src="/hero-cleaning.png"
              alt="Profissional da Bambela Clean a realizar um serviço de limpeza"
            />
          </div>

          <div className="floating-card">
            <div className="floating-icon">
              ✓
            </div>

            <div>
              <strong>
                Fresco. Limpo. Impecável.
              </strong>

              <span>
                Cuidamos de cada detalhe.
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
