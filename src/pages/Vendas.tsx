import { useEffect, useState, type ReactNode } from "react"
import { Link } from "react-router"
import Logo from "../components/Logo"
import VehicleCard from "../components/VehicleCard"
import {
  ADDRESS_LINE1,
  ADDRESS_LINE2,
  GOOGLE_MAPS_DIRECTIONS_LINK,
  PHONE_DISPLAY,
  whatsappLink,
} from "../data/contact"
import {
  syncSharedVehicleImages,
  syncSharedVehicles,
  useVehicles,
} from "../data/vehicleStore"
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
  const vehicles = useVehicles()
  const [inventoryState, setInventoryState] = useState<"loading" | "ready" | "error">("loading")
  const availableCars = vehicles.filter(
    (vehicle) => vehicle.status === "available" && vehicle.bodyType !== "Moto"
  )
  const featuredCars = [
    ...availableCars.filter((vehicle) => vehicle.featured),
    ...availableCars.filter((vehicle) => !vehicle.featured),
  ].slice(0, 3)

  useEffect(() => {
    const previousTitle = document.title
    document.title = "Encontre seu próximo seminovo | Rick Automóveis"
    return () => {
      document.title = previousTitle
    }
  }, [])

  useEffect(() => {
    let active = true

    async function loadInventory() {
      try {
        await syncSharedVehicles()
        await syncSharedVehicleImages()
        if (active) setInventoryState("ready")
      } catch (error) {
        console.error("Não foi possível atualizar o estoque.", error)
        if (active) setInventoryState("error")
      }
    }

    loadInventory()
    return () => {
      active = false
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
              Encontre um seminovo para sua rotina e seu orçamento, com atendimento direto do Rick.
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
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/65">
              <span><span className="mr-2 text-[#ccdd8f]">✓</span>Mais de 20 anos de história</span>
              <span><span className="mr-2 text-[#ccdd8f]">✓</span>Loja em Itajubá - MG</span>
            </div>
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

      <section className="border-t border-white/10 bg-[#10120e]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#ccdd8f]">
                Encontre seu próximo carro
              </p>
              <h2 className="text-3xl font-black sm:text-4xl">Conheça nosso estoque</h2>
              <p className="mt-3 text-white/60">Veja algumas opções e escolha a que combina com você.</p>
            </div>
            <Link to="/estoque" className="text-sm font-bold text-[#ccdd8f] transition-colors hover:text-white">
              Ver estoque completo <span aria-hidden="true">→</span>
            </Link>
          </div>

          {inventoryState === "loading" && (
            <p className="py-8 text-sm text-white/60" role="status">Carregando veículos...</p>
          )}
          {inventoryState === "error" && (
            <p className="py-8 text-sm text-white/70" role="status">
              Não foi possível carregar os veículos agora. Veja o estoque completo ou fale com o Rick.
            </p>
          )}
          {inventoryState === "ready" && featuredCars.length === 0 && (
            <p className="py-8 text-sm text-white/70">Consulte o Rick para conhecer as opções disponíveis.</p>
          )}
          {inventoryState === "ready" && featuredCars.length > 0 && (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {featuredCars.map((vehicle) => <VehicleCard key={vehicle.id} vehicle={vehicle} />)}
            </div>
          )}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#ccdd8f]">
            Atendimento de perto
          </p>
          <h2 className="text-3xl font-black leading-tight sm:text-4xl">
            Conte com o Rick na escolha do seu carro.
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-white/60">
            Há mais de 20 anos em Itajubá, a Rick Automóveis ajuda clientes a encontrar o carro certo.
          </p>
          <a
            href={GOOGLE_MAPS_DIRECTIONS_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#ccdd8f] transition-colors hover:text-white"
          >
            Conheça nossa loja <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            ["01", "Conte o que procura", "Fale sobre o carro que deseja e seu orçamento."],
            ["02", "Conheça as opções", "Tire suas dúvidas e compare os veículos disponíveis."],
            ["03", "Dê o próximo passo", "Converse com o Rick e venha conhecer seu escolhido."],
          ].map(([number, title, description]) => (
            <article key={number} className="rounded-lg border border-white/10 bg-white/[0.03] p-5">
              <span className="text-sm font-bold text-[#ccdd8f]">{number}</span>
              <h3 className="mt-5 text-base font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{description}</p>
            </article>
          ))}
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
              Chame no WhatsApp e conte o que você procura.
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
