
import {
  BadgeCheck,
  HeartHandshake,
  Leaf,
  Users,
} from "lucide-react";

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container about-grid">

        {/* FOTO DA EQUIPA */}
        <div className="about-image">
          <img
            src="/images/Team-photo.JPG"
            alt="Equipa profissional da Bambela Clean"
          />
        </div>

        {/* CONTEÚDO SOBRE A EMPRESA */}
        <div className="about-content">

          <div className="eyebrow">
            Por que escolher a Bambela Clean?
          </div>

          <h2>
            Um espaço mais limpo. Mais espaço para respirar.
          </h2>

          <p className="large-copy">
            A Bambela Clean presta serviços profissionais de limpeza,
            com especial atenção aos detalhes, tornando a limpeza
            mais simples e acessível para cada cliente.
          </p>

          {/* VALORES DA EMPRESA */}
          <div className="values-grid">

            <div>
              <BadgeCheck />
              <strong>Confiável</strong>
              <span>
                Respeitamos o seu tempo e o seu espaço.
              </span>
            </div>

            <div>
              <HeartHandshake />
              <strong>Cuidadosa</strong>
              <span>
                Tratamos cada espaço com muito cuidado.
              </span>
            </div>

            <div>
              <Users />
              <strong>Profissional</strong>
              <span>
                Uma equipa dedicada do início ao fim.
              </span>
            </div>

            <div>
              <Leaf />
              <strong>Flexível</strong>
              <span>
                Oferecemos soluções de limpeza adaptadas às suas necessidades.
              </span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
