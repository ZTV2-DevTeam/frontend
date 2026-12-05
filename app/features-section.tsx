import {
  Clapperboard,
  ClipboardCheck,
  PackageCheck,
  UsersRound,
  type LucideIcon,
} from "lucide-react"
import styles from "./landing-page.module.css"

interface Feature {
  icon: LucideIcon
  title: string
  description: string
}

const features: Feature[] = [
  {
    icon: Clapperboard,
    title: "Forgatások és események",
    description:
      "Rögzítsd a forgatás típusát (KaCsa, rendes, rendezvény vagy egyéb), dátumát, kezdését és végét, helyszínét, leírását és kapcsolattartóját.",
  },
  {
    icon: UsersRound,
    title: "Beosztás és stáb",
    description:
      "Rendeld hozzá a résztvevőket és szerepköreiket. Az elérhetőség-ellenőrzés segít kiszűrni a személyi ütközéseket.",
  },
  {
    icon: PackageCheck,
    title: "Felszerelés és partnerek",
    description:
      "Ellenőrizd az eszközök foglaltságát és működőképességét; rendelj partnerhelyszínt és kapcsolattartót a forgatáshoz.",
  },
  {
    icon: ClipboardCheck,
    title: "FTV Sync és igazoláskezelés",
    description:
      "A forgatásokhoz kapcsolódó hiányzásadatokat az FTV Sync csak olvasható API-n teszi elérhetővé az Igazoláskezelőnek. Az igazolási folyamat ott történik.",
  },
]

export function FeaturesSection() {
  return (
    <section
      className={styles.features}
      id="rendszer"
      aria-labelledby="features-heading"
    >
      <div className={styles.sectionShell}>
        <div className={styles.sectionHeading}>
          <h2 className={styles.sectionTitle} id="features-heading">
            Forgatási terv, stábbeosztás és felszerelés.
          </h2>
          <p className={styles.sectionDescription}>
            A forgatás típusa, időpontja, helyszíne, résztvevői és foglalt
            eszközei ugyanahhoz a tervhez kapcsolódnak.
          </p>
        </div>

        <div className={styles.featureGrid}>
          {features.map(({ icon: Icon, title, description }) => (
            <article className={styles.featureCard} key={title}>
              <div className={styles.featureContent}>
                <span className={styles.featureIcon} aria-hidden="true">
                  <Icon size={20} strokeWidth={1.8} />
                </span>
                <h3 className={styles.featureTitle}>{title}</h3>
                <p className={styles.featureDescription}>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
