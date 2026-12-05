"use client"

import Link from "next/link"
import Image from "next/image"
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Clapperboard,
  LockKeyhole,
} from "lucide-react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { FeaturesSection } from "@/app/features-section"
import { LandingStats } from "@/components/landing-stats"
import PaperCrumple from "@/components/paper-crumple"
import TechText from "@/components/tech-text"
import { FTVSyncBrand } from "@/components/ftv-sync-brand"
import { SiteFooter } from "@/components/site-footer"
import { useAuth } from "@/contexts/auth-context"
import styles from "./landing-page.module.css"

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
            <Clapperboard className={styles.brandIcon} strokeWidth={1.8} aria-hidden="true" />
            <span className={styles.brandText}>
              <strong>FTV</strong>
              <small>Forgatásszervezési Platform</small>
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
            <h1
              className={styles.heroTitle}
              id="landing-title"
              aria-label="A forgatás mögötti munka, egy helyen."
            >
              <span className="sr-only">A forgatás mögötti munka, egy helyen.</span>
              <span className={styles.heroTitleVisual} aria-hidden="true">
                <span className={styles.techTitleLine}>
                  <TechText
                    text="A forgatás"
                    align="left"
                    fontSize={110}
                    fontWeight={640}
                    reveal="letter"
                    specks={8}
                    labels={false}
                    draggable={false}
                    sweep={false}
                    intro="type"
                  />
                </span>
                <span className={styles.techTitleLine}>
                  <TechText
                    text="mögötti munka,"
                    align="left"
                    fontSize={110}
                    fontWeight={640}
                    reveal="letter"
                    specks={8}
                    labels={false}
                    draggable={false}
                    sweep={false}
                    intro="type"
                  />
                </span>
                <span className={`${styles.techTitleLine} ${styles.heroAccent}`}>
                  <TechText
                    text="egy helyen."
                    align="left"
                    fontSize={110}
                    fontWeight={640}
                    reveal="letter"
                    specks={8}
                    labels={false}
                    draggable={false}
                    sweep={false}
                    intro="type"
                  />
                </span>
              </span>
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

          <div className={styles.callSheetStage}>
            <PaperCrumple
              src="/images/ftv-call-sheet.svg"
              alt="Az FTV forgatási adatlapjának mintája"
              width={370}
              height={500}
              sceneHeight={520}
              releaseBehavior="creased"
              crumpleAmount={0.82}
              crumpleDuration={0.55}
              releaseDuration={0.4}
              foldCount={6}
              foldSharpness={0.6}
              wrinkleDepth={0.65}
              creaseStrength={0.18}
              paperColor="#f4f0e8"
              paperTexture={0.08}
              detail={44}
              draggable
              returnToOrigin
              className={styles.paperCrumple}
              style={{ height: "clamp(390px, 45vw, 520px)" }}
            />
            <p className={styles.paperHint}>Tartsd nyomva a lapot.</p>
          </div>
        </div>
      </section>

      <LandingStats />

      <FeaturesSection />

      <section className={styles.syncSection} id="ftv-sync" aria-labelledby="sync-title">
        <div className={styles.syncPanel}>
          <div className={styles.syncCopy}>
            <div className={styles.syncBrandLabel}>
              <FTVSyncBrand />
              <span className={styles.syncBrandDivider} aria-hidden="true" />
              <span className={styles.syncBrandContext}>FTV → Igazoláskezelő</span>
            </div>
            <h2 className={styles.syncTitle} id="sync-title">
              Az igazolásokat az osztályfőnökök az Igazoláskezelőben kezelik.
            </h2>
            <p className={styles.syncDescription}>
              Az FTV Sync csak olvasható API-n teszi elérhetővé az FTV
              forgatásokhoz kapcsolódó hiányzásadatait az Igazoláskezelő számára.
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
              <span className={styles.syncNodeLabel}>FORRÁS</span>
              <strong>FTV</strong>
              <small>Forgatásokhoz kapcsolódó hiányzásadatok</small>
            </div>
            <ArrowRight className={styles.syncArrow} size={20} />
            <div className={`${styles.syncNode} ${styles.syncNodeActive}`}>
              <span className={styles.syncNodeLabel}>ADATKAPCSOLAT</span>
              <strong>FTV Sync</strong>
              <small>Csak olvasható hozzáférés</small>
            </div>
            <ArrowRight className={styles.syncArrow} size={20} />
            <div className={styles.syncNode}>
              <span className={styles.syncNodeLabel}>IGAZOLÁSI FELÜLET</span>
              <strong className={styles.syncDestination}>
                <Image
                  src="/images/igazolas-icon.png"
                  width={24}
                  height={24}
                  alt=""
                />
                Igazoláskezelő
              </strong>
              <small>Itt kezelik az igazolásokat</small>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.accessSection} aria-labelledby="access-title">
        <div className={styles.accessPanel}>
          <div className={styles.accessCopy}>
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
