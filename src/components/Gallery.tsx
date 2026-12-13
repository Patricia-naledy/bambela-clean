
const images = [
  "/images/cleaning-1.jpeg",
  "/images/cleaning-2.jpeg",
  "/images/cleaning-3.JPG",
];

export default function Gallery() {
  return (
    <section className="section gallery-section">
      <div className="container">
        <div className="section-heading">
          <div>
            <div className="eyebrow">Os Nossos Trabalhos</div>
            <h2>Momentos Brilhantes.</h2>
          </div>

          <p>
            Descubra a qualidade e a atenção ao detalhe
            presentes em cada serviço da Bambela Clean.
          </p>
        </div>

        <div className="gallery-grid">
          {images.map((src, index) => (
            <div
              className={`gallery-item gallery-${index + 1}`}
              key={src}
            >
              <div className="gallery-image-wrapper">
                <img
                  src={src}
                  alt={`Trabalho realizado pela Bambela Clean ${index + 1}`}
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
