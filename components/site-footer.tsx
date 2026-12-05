import Link from "next/link"
import {
  ArrowUpRight,
  ChevronDown,
  Clapperboard,
  MessageSquare,
  Palette,
} from "lucide-react"
import { ThemeSelector } from "@/components/theme-selector"
import { CONTACT_CONFIG } from "@/lib/config"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background text-foreground">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_auto] md:gap-16">
          <div className="max-w-sm">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-semibold tracking-tight"
              aria-label="FTV – főoldal"
            >
              <span className="grid size-9 place-items-center rounded-md bg-primary text-primary-foreground">
                <Clapperboard className="size-[18px]" aria-hidden="true" />
              </span>
              <span className="text-lg">FTV</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Forgatásszervezés a Kőbányai Szent László Gimnázium Média
              Tagozatának.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-8 text-sm sm:grid-cols-3 sm:gap-x-10">
            <div className="flex flex-col items-start gap-3">
              <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                Rendszer
              </h2>
              <Link className="transition-colors hover:text-primary" href="/login">
                Belépés
              </Link>
              <Link className="transition-colors hover:text-primary" href="/changelog">
                Változások
              </Link>
            </div>

            <div className="flex flex-col items-start gap-3">
              <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                Kapcsolat
              </h2>
              <a
                className="break-all transition-colors hover:text-primary"
                href={`mailto:${CONTACT_CONFIG.PRIMARY_EMAIL}`}
              >
                {CONTACT_CONFIG.PRIMARY_EMAIL}
              </a>
              <a
                className="inline-flex items-center gap-1.5 transition-colors hover:text-primary"
                href="https://forms.gle/ATyvgiutqNNaKT46A"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageSquare className="size-3.5" aria-hidden="true" />
                Visszajelzés
                <ArrowUpRight className="size-3" aria-hidden="true" />
              </a>
            </div>

            <div className="flex flex-col items-start gap-3">
              <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                Dokumentumok
              </h2>
              <a
                className="transition-colors hover:text-primary"
                href="https://sso.szlg.info/aszf"
              >
                ÁSZF
              </a>
              <a
                className="transition-colors hover:text-primary"
                href="https://sso.szlg.info/adatvedelem"
              >
                Adatvédelem
              </a>
            </div>
          </div>
        </div>

        <div className="mt-9 flex flex-col gap-5 border-t border-border pt-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {CONTACT_CONFIG.ORG_NAME}. Minden
            jog fenntartva.
          </p>

          <details className="group w-full sm:w-auto">
            <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-medium text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              <Palette className="size-4 text-primary" aria-hidden="true" />
              Megjelenés
              <ChevronDown
                className="size-4 transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <div className="mt-4 rounded-lg border border-border bg-card p-4 sm:w-[22rem]">
              <ThemeSelector />
            </div>
          </details>
        </div>
      </div>
    </footer>
  )
}
