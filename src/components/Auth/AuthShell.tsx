import type { ReactNode, CSSProperties } from "react";
import { MonitorIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type PartnerLogo = {
  src: string;
  alt: string;
  href?: string;
};

// Versões brancas dos logos (pasta logos_home), na ordem do design.
const partnerLogos: PartnerLogo[] = [
  {
    src: "/images/logos_home/BSObgg.svg",
    alt: "UNISC - Universidade de Santa Cruz do Sul",
    href: "https://www.unisc.br",
  },
  {
    src: "/images/logos_home/Novo-Psicologia-Vertical-Branco (1) 1.svg",
    alt: "Programa de Pós-Graduação em Psicologia",
  },
  {
    src: "/images/logos_home/Gemini_Generated_Image_amo0kpamo0kpamo0 1.svg",
    alt: "PPGSPI",
  },
  {
    src: "/images/logos_home/ambitrans 1.svg",
    alt: "AMBITRANS",
  },
  {
    src: "/images/logos_home/fp-1 1.svg",
    alt: "Fundo Positivo",
  },
  {
    src: "/images/logos_home/fp-2 1.svg",
    alt: "Fundo Positivo LGBTQIA+",
  },
];

// Paleta do design aplicada como tokens de tema (escopada ao shell).
// Assim todos os componentes shadcn (Input, Select, Checkbox, Button,
// Popover/Calendar…) adotam o visual escuro/amarelo automaticamente.
const authTheme = {
  "--background": "#0a0e42",
  "--foreground": "#ffffff",
  "--card": "#141737",
  "--card-foreground": "#ffffff",
  "--popover": "#171a45",
  "--popover-foreground": "#ffffff",
  "--primary": "#ebe84c",
  "--primary-foreground": "#0a0e42",
  "--secondary": "#1c2050",
  "--secondary-foreground": "#ffffff",
  "--muted": "#1c2050",
  "--muted-foreground": "#9aa0c0",
  "--accent": "#232760",
  "--accent-foreground": "#ffffff",
  "--border": "rgba(255,255,255,0.10)",
  "--input": "rgba(255,255,255,0.16)",
  "--ring": "#6c5ce7",
} as CSSProperties;

/** Card escuro padrão das telas de autenticação. */
export function AuthCard({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "relative w-full max-w-sm rounded-2xl border border-white/10 bg-[#141737] p-8 shadow-xl shadow-black/30",
        className
      )}
    >
      {children}
    </div>
  );
}

/**
 * Shell visual compartilhado das telas de autenticação (login, registro,
 * completar perfil): fundo escuro, blurs, balão, composição geométrica,
 * logo responsivo e rodapé de parceiros. O conteúdo (card) vem por `children`.
 */
export function AuthShell({ children }: { children: ReactNode }) {
  return (
    <div
      className="dark relative min-h-svh flex flex-col overflow-hidden bg-[#0a0e42] text-white"
      style={authTheme}
    >
      {/* ========== FUNDO / GRADIENTES ========== */}
      <div className="pointer-events-none absolute inset-0">
        {/* brilho violeta atrás do balão (canto superior esquerdo) */}
        <div className="absolute -top-32 -left-32 h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle,#6c5cf0_0%,transparent_65%)] opacity-70 blur-2xl" />
        {/* brilho violeta atrás da composição geométrica (canto inferior direito) */}
        <div className="absolute -bottom-32 -right-32 h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle,#6c5cf0_0%,transparent_65%)] opacity-60 blur-2xl" />
      </div>

      {/* Balão de fala decorativo (topo esquerdo) */}
      <img
        src="/images/Vector.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-[46vw] max-h-[440px] min-h-[150px] w-auto opacity-90 sm:h-[22vw]"
      />

      {/* Status monitor — bottom left */}
      <div className="hidden lg:block fixed bottom-10 left-4 opacity-90 z-50">
        <DropdownMenu>
          <DropdownMenuTrigger>
            <MonitorIcon className="h-5 w-5 text-white/40 hover:text-white/80 transition-colors" />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-96 p-0 m-3 rounded-xl shadow-lg border border-white/10 bg-[#14173d]/90 backdrop-blur-sm">
            <DropdownMenuItem className="p-0 m-0">
              <iframe
                src="https://mentis.instatus.com/"
                style={{ border: "none", width: "400px", height: "600px" }}
                className="rounded-lg p-0"
              ></iframe>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* ========== LOGO (topo) ========== */}
      {/* Mobile: alinhado à direita (ao lado do balão). Desktop: centralizado. */}
      <header className="relative z-10 flex justify-end px-6 pt-10 sm:justify-center">
        <img
          src="/images/Group 4.svg"
          alt="Orgulho-vidade"
          className="h-20 sm:h-28"
        />
      </header>

      {/* ========== CONTEÚDO PRINCIPAL ========== */}
      <main className="relative z-10 flex flex-1 flex-col items-center justify-center gap-6 px-4 py-10 sm:px-6">
        {/* Composição geométrica (canto inferior direito) */}
        <img
          src="/images/Frame 1.svg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 h-[52vw] max-h-[460px] min-h-[190px] w-auto opacity-95 sm:h-[23vw]"
        />

        {children}
      </main>

      {/* ========== PARTNER LOGOS FOOTER ========== */}
      <footer className="relative z-10 border-t border-white/10 bg-[#080b30]/70 backdrop-blur-sm">
        <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
          <p className="text-center text-[0.65rem] sm:text-xs font-semibold uppercase tracking-[0.2em] text-white/40 mb-5 sm:mb-6">
            Realização e Apoio
          </p>

          {/* Logo row — grade 3x2 no mobile, linha única no desktop */}
          <div className="grid grid-cols-3 place-items-center gap-x-4 gap-y-6 sm:flex sm:flex-wrap sm:justify-center sm:gap-8 md:gap-10">
            {partnerLogos.map((logo) => {
              const img = (
                <img
                  key={logo.alt}
                  src={logo.src}
                  alt={logo.alt}
                  className="h-12 sm:h-16 md:h-20 w-auto max-w-[110px] sm:max-w-[190px] object-contain opacity-80 hover:opacity-100 transition-all duration-300 hover:scale-105"
                />
              );

              if (logo.href) {
                return (
                  <a
                    key={logo.alt}
                    href={logo.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-shrink-0"
                  >
                    {img}
                  </a>
                );
              }

              return (
                <div key={logo.alt} className="flex-shrink-0">
                  {img}
                </div>
              );
            })}
          </div>

          <p className="mt-6 text-center text-[0.55rem] text-white/30 font-light">
            Desenvolvido com ❤️ por Iury da Silva
          </p>
        </div>
      </footer>
    </div>
  );
}
