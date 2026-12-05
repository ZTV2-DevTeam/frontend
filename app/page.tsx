"use client"

import Link from "next/link"
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clapperboard,
  ClipboardCheck,
  LockKeyhole,
  UsersRound,
} from "lucide-react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { FeaturesSection } from "@/app/features-section"
import { SiteFooter } from "@/components/site-footer"
import { useAuth } from "@/contexts/auth-context"
import styles from "./landing-page.module.css"

const workflowRows = [
  {
    number: "01",
    icon: CalendarDays,
    title: "Forgatási terv",
    detail: "Időpont · helyszín · részletek",
  },
  {
    number: "02",
    icon: UsersRound,
    title: "Beosztás és felszerelés",
    detail: "Stáb · eszközök · elérhetőség",
  },
  {
    number: "03",
    icon: ClipboardCheck,
    title: "Hiányzásadatok",
    detail: "Kapcsolat az Igazoláskezelővel",
  },
]

function WorkflowPreview() {
  return (
    <div className={styles.planPanel} aria-hidden="true">
      <div className={styles.planTopline}>
        <span>FTV / MUNKAFOLYAMAT</span>
        <span>TERVEZÉS · SZERVEZÉS</span>
      </div>

      <div className={styles.planHeading}>
        <span className={styles.planEyebrow}>A FORGATÁS KÖRÉ ÉPÍTVE</span>
        <h2>
          Minden fontos
          <br />
          részlet együtt.
        </h2>
      </div>

      <div className={styles.planRows}>
        {workflowRows.map(({ number, icon: Icon, title, detail }) => (
          <div className={styles.planRow} key={number}>
            <span className={styles.planNumber}>{number}</span>
            <span className={styles.planIcon}>
              <Icon size={18} strokeWidth={1.7} />
            </span>
            <span className={styles.planText}>
              <strong>{title}</strong>
              <small>{detail}</small>
            </span>
            <ArrowRight className={styles.planArrow} size={16} />
          </div>
        ))}
      </div>

      <div className={styles.planFooter}>
        <span className={styles.syncTag}>FTV Sync</span>
        <span className={styles.planFooterText}>külső adatkapcsolat</span>
        <Clapperboard className={styles.planClapper} size={19} strokeWidth={1.6} />
      </div>
    </div>
  )
}

export default function LandingPage() {
  const { isAuthenticated, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.push("/app/iranyitopult")
    }
  }, [isAuthenticated, isLoading, router])

  if (isLoading) {
    return (
      <div className={styles.loading} role="status" aria-live="polite">
        <span className={styles.loadingSpinner} aria-hidden="true" />
        <span>Az FTV betöltése…</span>
      </div>
    )
  }

  if (isAuthenticated) {
    return null
  }

  return (
    <div className={styles.landing}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/" className={styles.brand} aria-label="FTV – főoldal">
            <span className={styles.brandIcon}>
              <Clapperboard size={21} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span className={styles.brandText}>
              <strong>FTV</strong>
              <small>Média Tagozat</small>
            </span>
          </Link>

          <nav className={styles.desktopNav} aria-label="Főnavigáció">
            <a href="#rendszer">A rendszer</a>
            <a href="#ftv-sync">FTV Sync</a>
            <Link href="/changelog">Változások</Link>
          </nav>

          <div className={styles.headerActions}>
            <Link href="/login" className={styles.headerLogin}>
              Belépés
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <nav className={styles.mobileNav} aria-label="Főnavigáció">
          <a href="#rendszer">A rendszer</a>
          <a href="#ftv-sync">FTV Sync</a>
          <Link href="/changelog">Változások</Link>
        </nav>
      </header>

      <section className={styles.hero} aria-labelledby="landing-title">
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowMark} aria-hidden="true" />
              Kőbányai Szent László Gimnázium · Média Tagozat
            </p>

            <h1 className={styles.heroTitle} id="landing-title">
              <span>A forgatás</span>
              <span>mögötti munka,</span>
              <span className={styles.heroAccent}>egy helyen.</span>
            </h1>

            <p className={styles.heroDescription}>
              Az FTV a forgatások tervezését, a beosztásokat, a stábokat és a
              felszereléseket kapcsolja össze a Média Tagozat mindennapi
              munkájában.
            </p>

            <div className={styles.heroActions}>
              <Link href="/login" className={styles.primaryAction}>
                Belépés az FTV-be
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a href="#rendszer" className={styles.secondaryAction}>
                Ismerd meg a rendszert
                <ArrowDown size={16} aria-hidden="true" />
              </a>
            </div>

            <p className={styles.accessNote}>
              <LockKeyhole size={15} strokeWidth={1.8} aria-hidden="true" />
              Zártkörű rendszer · nyilvános regisztráció nincs
            </p>
          </div>

          <WorkflowPreview />
        </div>
      </section>

      <FeaturesSection />

      <section className={styles.syncSection} id="ftv-sync" aria-labelledby="sync-title">
        <div className={styles.syncPanel}>
          <div className={styles.syncCopy}>
            <p className={styles.eyebrow}>FTV SYNC · KÜLÖN FELÜLET</p>
            <h2 className={styles.syncTitle} id="sync-title">
              Az igazoláskezelésnek külön helye van.
            </h2>
            <p className={styles.syncDescription}>
              Az FTV Sync a forgatásokhoz kapcsolódó hiányzásadatokat csak
              olvasható kapcsolaton teszi elérhetővé az Igazoláskezelő számára.
              Az osztályfőnöki igazoláskezelés ezen a külön felületen történik,
              nem az FTV-ben.
            </p>
            <a
              href="https://igazolas.szlg.info"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.externalLink}
            >
              Igazoláskezelő megnyitása
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <span className={styles.externalHost}>igazolas.szlg.info</span>
          </div>

          <div className={styles.syncDiagram} aria-hidden="true">
            <div className={styles.syncNode}>
              <span className={styles.syncNodeNumber}>01</span>
              <strong>FTV</strong>
              <small>forgatási adatok</small>
            </div>
            <ArrowRight className={styles.syncArrow} size={20} />
            <div className={`${styles.syncNode} ${styles.syncNodeActive}`}>
              <span className={styles.syncNodeNumber}>02</span>
              <strong>FTV Sync</strong>
              <small>read-only kapcsolat</small>
            </div>
            <ArrowRight className={styles.syncArrow} size={20} />
            <div className={styles.syncNode}>
              <span className={styles.syncNodeNumber}>03</span>
              <strong>Igazoláskezelő</strong>
              <small>külön rendszer</small>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.accessSection} aria-labelledby="access-title">
        <div className={styles.accessPanel}>
          <div className={styles.accessCopy}>
            <p className={styles.eyebrow}>HOZZÁFÉRÉS</p>
            <h2 id="access-title">Belső használatra készült.</h2>
            <p>
              Az FTV a Kőbányai Szent László Gimnázium Média Tagozatának
              zártkörű rendszere. Ha már van hozzáférésed, a saját fiókoddal
              vagy SZLG+-szal tudsz belépni.
            </p>
          </div>
          <Link href="/login" className={styles.accessAction}>
            Belépés a rendszerbe
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
