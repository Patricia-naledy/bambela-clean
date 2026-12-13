
import { useState } from "react";
import type { FormEvent } from "react";
import { Send, ShieldCheck } from "lucide-react";

export default function QuoteSection() {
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

    formData.append("_subject", "Novo pedido de cotação - Bambela Clean");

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
        throw new Error("Não foi possível enviar o pedido.");
      }

      setSent(true);
      form.reset();
    } catch {
      setError(
        "Ocorreu um erro ao enviar o pedido. Por favor, tente novamente."
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="quote-section section" id="quote">
      <div className="container quote-grid">

        <div className="quote-copy">
          <div className="eyebrow">
            Solicite a sua cotação
          </div>

          <h2>
            Diga-nos o que precisa de ser limpo.
          </h2>

          <p>
            Partilhe alguns detalhes e a Bambela Clean
            ajudará a preparar uma cotação adequada
            às suas necessidades.
          </p>

          <div className="quote-points">
            <span>
              <ShieldCheck size={19} />
              Cotação sem compromisso
            </span>

            <span>
              <ShieldCheck size={19} />
              Agendamento flexível
            </span>

            <span>
              <ShieldCheck size={19} />
              Serviços residenciais e comerciais
            </span>
          </div>
        </div>

        <form
          className="quote-form card"
          onSubmit={submit}
        >

          <div className="form-row">
            <label>
              Nome completo
              <input
                required
                name="nome"
                placeholder="O seu nome"
              />
            </label>

            <label>
              Telefone
              <input
                required
                name="telefone"
                type="tel"
                placeholder="+258 ..."
              />
            </label>
          </div>

          <label>
            Endereço de e-mail
            <input
              type="email"
              name="email"
              required
              placeholder="seuemail@exemplo.com"
            />
          </label>

          <label>
            Serviço

            <select name="servico" defaultValue="" required>
              <option value="" disabled>
                Selecione o serviço
              </option>

              <option>Limpeza básica</option>
              <option>Limpeza profunda</option>
              <option>Limpeza pós-obra</option>
              <option>Escritórios e instituições</option>
              <option>Outros</option>
            </select>
          </label>

          <label>
            Frequência do serviço

            <div className="radio-grid">
              <label className="radio-card">
                <input
                  type="radio"
                  name="frequencia"
                  value="Uma vez"
                  defaultChecked
                />
                Uma vez
              </label>

              <label className="radio-card">
                <input
                  type="radio"
                  name="frequencia"
                  value="Recorrente"
                />
                Recorrente
              </label>
            </div>
          </label>

          <label>
            Mensagem

            <textarea
              name="mensagem"
              rows={4}
              placeholder="Informe-nos sobre o espaço, a dimensão, a data pretendida, entre outros detalhes."
            />
          </label>

          <button
            className="button button-primary full"
            type="submit"
            disabled={sending}
          >
            {sending ? (
              "A enviar pedido..."
            ) : (
              <>
                Enviar pedido <Send size={17} />
              </>
            )}
          </button>

          {sent && (
            <p className="form-success" role="status">
              O seu pedido foi enviado com sucesso!
              A equipa da Bambela Clean entrará em contacto consigo.
            </p>
          )}

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

        </form>
      </div>
    </section>
  );
}
