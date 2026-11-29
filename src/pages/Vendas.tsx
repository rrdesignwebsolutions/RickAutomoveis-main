import { useEffect, type ReactNode } from "react"

import Logo from "../components/Logo"

import {
  ADDRESS_LINE1,
  ADDRESS_LINE2,
  PHONE_DISPLAY,
  whatsappLink,
} from "../data/contact"

const SALES_MESSAGE =
  "Olá, Rick! Estou procurando um seminovo e gostaria de ajuda para encontrar uma opção que combine com meu orçamento e minha necessidade."

const whatsappUrl = whatsappLink(SALES_MESSAGE)

function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.555 4.116 1.529 5.845L0 24l6.335-1.51A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.822 9.822 0 01-5.011-1.375l-.36-.213-3.732.889.939-3.634-.234-.374A9.807 9.807 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z" />
    </svg>
  )
}

function WhatsAppButton({
  children,
  className = "",
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-14 items-center justify-center gap-3 rounded-md px-6 py-4 text-center text-sm font-bold transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 sm:text-base ${className}`}
      style={{
        background: "#25D366",

        boxShadow: "0 12px 32px rgba(37, 211, 102, 0.2)",

        color: "#07120b",

        fontFamily: "Montserrat, sans-serif",
      }}
    >
      <WhatsAppIcon />
      {children}
    </a>
  )
}

const concerns = [
  {
    number: "01",

    title: "Medo de comprar no escuro?",

    description:
      "Converse com quem conhece cada carro e tire suas dúvidas antes de decidir.",
  },

  {
    number: "02",

    title: "Cansou de anúncio que não responde?",

    description:
      "Fale diretamente com o Rick pelo WhatsApp, sem formulário e sem enrolação.",
  },

  {
    number: "03",

    title: "Não sabe qual carro cabe na sua rotina?",

    description:
      "Conte o que você precisa e receba ajuda para comparar as opções do estoque.",
  },
]

export default function Vendas() {
  useEffect(() => {
    const previousTitle = document.title

    document.title = "Encontre seu próximo seminovo | Rick Automóveis"

    return () => {
      document.title = previousTitle
    }
  }, [])

  return (
    <main className="min-h-screen overflow-hidden bg-[#090a08] text-white">
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8">
          <Logo size="sm" />
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/35 px-4 py-2.5 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:border-[#25D366]/60 sm:text-sm"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
            Fale com o Rick
          </a>
        </div>
      </header>

      <section className="relative flex min-h-[760px] items-center overflow-hidden sm:min-h-[820px]">
        <div
          className="absolute inset-0 bg-cover bg-[center_58%]"
          style={{ backgroundImage: "url('/showroom.png')" }}
          role="img"
          aria-label="Fachada da Rick Automóveis com veículos seminovos"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#090a08] via-[#090a08]/90 to-[#090a08]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090a08] via-transparent to-black/35" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-20 pt-36 sm:px-8 sm:pb-28 sm:pt-40">
          <div className="max-w-3xl">
            <p
              className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#ccdd8f] sm:text-sm"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span className="h-px w-8 bg-[#ccdd8f]" />
              Rick Automóveis · Itajubá - MG
            </p>
            <h1
              className="text-4xl font-black leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Seu próximo carro
              <br />
              <span className="text-[#ccdd8f]">não precisa virar</span>
              <br />
              uma dor de cabeça.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:mt-7 sm:text-xl">
              Comprar um seminovo dá insegurança? Fale direto com o Rick, tire
              suas dúvidas e encontre uma opção que faça sentido para você — sem
              pressão e sem perder tempo.
            </p>

            <div className="mt-8 flex max-w-xl flex-col gap-3 sm:mt-10 sm:flex-row">
              <WhatsAppButton className="w-full sm:w-auto">
                Quero encontrar meu carro
              </WhatsAppButton>
              <a
                href="/estoque"
                className="inline-flex min-h-14 items-center justify-center rounded-md border border-white/25 bg-white/5 px-6 py-4 text-center text-sm font-bold text-white transition-colors hover:border-[#ccdd8f] hover:bg-white/10 sm:text-base"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Ver estoque completo
                <span aria-hidden="true" className="ml-2 text-[#ccdd8f]">
                  →
                </span>
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-xs text-white/65 sm:text-sm">
              <span className="inline-flex items-center gap-2">
                <span className="text-[#ccdd8f]" aria-hidden="true">
                  ✓
                </span>{" "}
                Mais de 20 anos de história
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="text-[#ccdd8f]" aria-hidden="true">
                  ✓
                </span>{" "}
                Atendimento direto e próximo
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="text-[#ccdd8f]" aria-hidden="true">
                  ✓
                </span>{" "}
                Estoque online atualizado
              </span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#090a08] to-transparent" />
      </section>

      <section className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p
              className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#ccdd8f]"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              A gente entende
            </p>
            <h2
              className="text-3xl font-black leading-tight sm:text-4xl"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Comprar um carro é uma decisão grande.{" "}
              <span className="text-white/45">
                Você não precisa decidir sozinho.
              </span>
            </h2>
            <p className="mt-5 max-w-lg leading-relaxed text-white/60">
              O carro precisa servir à sua vida — e a escolha merece conversa
              clara. Na Rick Automóveis, você pode perguntar, comparar e
              entender suas opções antes de dar o próximo passo.
            </p>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {concerns.map((concern) => (
              <article
                key={concern.number}
                className="grid gap-3 py-6 sm:grid-cols-[64px_1fr] sm:gap-5 sm:py-7"
              >
                <span
                  className="text-sm font-bold tracking-widest text-[#ccdd8f]"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  {concern.number}
                </span>
                <div>
                  <h3
                    className="text-lg font-bold sm:text-xl"
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    {concern.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/55 sm:text-base">
                    {concern.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#10110e]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p
              className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#ccdd8f]"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Simples assim
            </p>
            <h2
              className="text-3xl font-black sm:text-4xl"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Do primeiro oi até o próximo destino.
            </h2>
            <p className="mt-4 leading-relaxed text-white/60">
              Sem complicar. Você conversa, explica o que procura e conhece as
              opções disponíveis.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[
              [
                "01",
                "Chame o Rick",
                "Toque no botão e conte o que está procurando.",
              ],

              [
                "02",
                "Converse sem pressa",
                "Tire dúvidas sobre os veículos e compare as opções.",
              ],

              [
                "03",
                "Escolha com clareza",
                "Encontre o seminovo que combina com você.",
              ],
            ].map(([number, title, description]) => (
              <article
                key={number}
                className="rounded-lg border border-white/10 bg-black/25 p-6 sm:p-8"
              >
                <span
                  className="text-sm font-bold tracking-widest text-[#ccdd8f]"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  {number}
                </span>
                <h3
                  className="mt-5 text-lg font-bold"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden px-5 py-20 sm:px-8 sm:py-28">
        <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ccdd8f]/10 blur-[100px]" />
        <div className="relative mx-auto flex max-w-4xl flex-col items-center text-center">
          <p
            className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#ccdd8f]"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Sua próxima história pode começar aqui
          </p>
          <h2
            className="text-3xl font-black leading-tight sm:text-5xl"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Vamos encontrar um carro que combina com você?
          </h2>
          <p className="mt-5 max-w-xl leading-relaxed text-white/60">
            Chame o Rick agora. Uma conversa pode deixar sua escolha muito mais
            tranquila.
          </p>
          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <WhatsAppButton className="w-full sm:w-auto">
              Chamar o Rick no WhatsApp
            </WhatsAppButton>
            <a
              href="/estoque"
              className="inline-flex min-h-14 items-center justify-center rounded-md border border-white/20 px-6 py-4 text-sm font-bold text-white transition-colors hover:border-[#ccdd8f] hover:text-[#ccdd8f] sm:text-base"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Explorar o estoque
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-black/30">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-8 text-center sm:flex-row sm:px-8 sm:text-left">
          <div>
            <p className="text-sm font-semibold">Rick Automóveis</p>
            <p className="mt-1 text-xs text-white/45">
              {ADDRESS_LINE1}, {ADDRESS_LINE2}
            </p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-[#ccdd8f] transition-colors hover:text-white"
          >
            WhatsApp · {PHONE_DISPLAY}
          </a>
        </div>
        <p className="pb-6 text-center text-xs text-[#838383]">
          Desenvolvido por{" "}
          <a
            href="https://ruanramosdigital.com.br/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-white transition-colors hover:text-[#ccdd8f]"
          >
            Ruan Ramos Digital
          </a>
        </p>
      </footer>
    </main>
  )
}
