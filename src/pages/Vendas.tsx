import { useEffect, type ReactNode } from "react"
import { Link } from "react-router"
import Logo from "../components/Logo"
import {
  ADDRESS_LINE1,
  ADDRESS_LINE2,
  PHONE_DISPLAY,
  whatsappLink,
} from "../data/contact"
import rickFrente from "../imports/rick frente.png"

const whatsappUrl = whatsappLink(
  "Olá, Rick! Quero encontrar meu próximo carro. Pode me ajudar?"
)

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
      className={`inline-flex min-h-14 items-center justify-center gap-3 rounded-md bg-[#25D366] px-6 py-4 text-center text-sm font-bold text-[#07120b] shadow-[0_12px_32px_rgba(37,211,102,0.2)] transition-all hover:-translate-y-0.5 hover:brightness-110 sm:text-base ${className}`}
      style={{ fontFamily: "Montserrat, sans-serif" }}
    >
      <WhatsAppIcon />
      {children}
    </a>
  )
}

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
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8">
          <Logo size="sm" />
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-semibold transition-colors hover:border-[#25D366]/60 sm:text-sm"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
            Fale com o Rick
          </a>
        </div>
      </header>

      <section className="relative">
        <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-[#ccdd8f]/5 blur-[100px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[#ccdd8f] sm:text-sm">
              Rick Automóveis · Itajubá - MG
            </p>
            <h1 className="text-4xl font-black leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              Seu próximo carro{" "}
              <span className="text-[#ccdd8f]">está aqui.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-white/70 sm:text-xl">
              Encontre seu seminovo e fale direto com o Rick pelo WhatsApp.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton>Falar com o Rick</WhatsAppButton>
              <Link
                to="/estoque"
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-md border border-white/25 px-6 py-4 text-center text-sm font-bold transition-colors hover:border-[#ccdd8f] hover:text-[#ccdd8f] sm:text-base"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Ver estoque <span aria-hidden="true">→</span>
              </Link>
            </div>
            <p className="mt-7 text-sm text-white/55">
              <span className="mr-2 text-[#ccdd8f]">✓</span>
              Mais de 20 anos de história em Itajubá
            </p>
          </div>

          <div className="relative">
            <div className="aspect-[3/2] overflow-hidden rounded-lg border border-white/10 bg-[#151713]">
              <img
                src={rickFrente}
                alt="Rick em frente à Rick Automóveis, em Itajubá"
                className="h-full w-full scale-125 object-cover"
              />
            </div>
            <div className="absolute -bottom-4 left-4 rounded-md bg-[#ccdd8f] px-5 py-3 text-[#10120b] shadow-xl sm:left-6">
              <p className="font-bold" style={{ fontFamily: "Montserrat, sans-serif" }}>
                Rick Automóveis
              </p>
              <p className="text-xs">Seu próximo carro começa aqui.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#11130f]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#ccdd8f]">
              Atendimento direto
            </p>
            <h2 className="text-2xl font-black sm:text-3xl">
              Vamos encontrar seu carro?
            </h2>
            <p className="mt-2 text-sm text-white/60 sm:text-base">
              Conte ao Rick o que você procura.
            </p>
          </div>
          <WhatsAppButton className="w-full md:w-auto">
            Chamar no WhatsApp
          </WhatsAppButton>
        </div>
      </section>

      <footer className="bg-black/30">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-8 text-center sm:flex-row sm:px-8 sm:text-left">
          <div>
            <p className="text-sm font-semibold">Rick Automóveis</p>
            <p className="mt-1 text-xs text-white/50">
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
