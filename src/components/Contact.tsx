
import { useState } from "react";
import type { FormEvent } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { contact } from "../data/siteData";

export default function Contact() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setSending(true);
    setSent(false);
    setError("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    formData.append("_subject", "Nova mensagem - Bambela Clean");

    try {
      const response = await fetch(
        "https://formspree.io/f/mzegekpp",
        {
          method: "POST",
          body: formData,
          headers: {
            Accept: "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Não foi possível enviar a mensagem.");
      }

      setSent(true);
      form.reset();
    } catch {
      setError(
        "Não foi possível enviar a mensagem. Tente novamente."
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="contact-panel">

          <div>
            <div className="eyebrow">
              Contacte a Bambela Clean
            </div>

            <h2>
              Está pronto para um espaço mais limpo?
            </h2>

            <p>
              Entre em contacto e diga-nos o que precisa de ser limpo.
              Ajudaremos a escolher o melhor serviço.
            </p>

            <div className="contact-list">
              <a href={`tel:${contact.phone}`}>
                <Phone /> {contact.phone}
              </a>

              <a href={`mailto:${contact.email}`}>
                <Mail /> {contact.email}
              </a>

              <span>
                <MapPin /> {contact.address}
              </span>
            </div>
          </div>

          <div className="contact-mini-form card">
            <h3>Envie uma mensagem</h3>

            <form onSubmit={submit}>
              <input
                type="text"
                name="name"
                placeholder="Nome completo"
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Endereço de e-mail"
                required
              />

              <textarea
                name="message"
                rows={4}
                placeholder="Escreva a sua mensagem..."
                required
              />

              <button
                className="button button-primary full"
                type="submit"
                disabled={sending}
              >
                {sending ? (
                  "A enviar..."
                ) : (
                  <>
                    Enviar mensagem <Send size={17} />
                  </>
                )}
              </button>

              {sent && (
                <p className="form-success" role="status">
                  A sua mensagem foi enviada com sucesso!
                  Obrigado por contactar a Bambela Clean.
                </p>
              )}

              {error && (
                <p className="form-error" role="alert">
                  {error}
                </p>
              )}
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
