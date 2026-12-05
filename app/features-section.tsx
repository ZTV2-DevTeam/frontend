import {
  CheckCircle2,
  Clapperboard,
  ClipboardCheck,
  PackageCheck,
  UsersRound,
  type LucideIcon,
} from "lucide-react"
import styles from "./landing-page.module.css"

interface Feature {
  number: string
  icon: LucideIcon
  title: string
  description: string
}

const features: Feature[] = [
  {
    number: "01",
    icon: Clapperboard,
    title: "Forgatások és események",
    description:
      "KaCsa, rendes forgatás, rendezvény vagy egyéb munka — időponttal, helyszínnel és a hozzá tartozó részletekkel.",
  },
  {
    number: "02",
    icon: UsersRound,
    title: "Beosztások és stábok",
    description:
      "A résztvevők és szerepkörök a forgatási tervhez kapcsolódnak. Az elérhetőség ellenőrzése segít elkerülni a beosztási ütközéseket.",
  },
  {
    number: "03",
    icon: PackageCheck,
    title: "Felszerelés és partnerek",
    description:
      "Eszköznyilvántartás és foglalási ütközések ellenőrzése, valamint partnerhelyszínek és kapcsolattartók kezelése.",
  },
  {
    number: "04",
    icon: ClipboardCheck,
    title: "Hiányzásadatok és FTV Sync",
    description:
      "Az FTV Sync a forgatásokhoz kapcsolódó hiányzásadatokat csak olvasható módon teszi elérhetővé a különálló Igazoláskezelő számára.",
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
          <p className={styles.eyebrow}>MIRE VALÓ AZ FTV</p>
          <h2 className={styles.sectionTitle} id="features-heading">
            A forgatás minden részlete számít.
          </h2>
          <p className={styles.sectionDescription}>
            Egy helyen átlátható a tervezés, a beosztás, a felszerelés és a
            forgatáshoz kapcsolódó adatkapcsolat.
          </p>
        </div>

        <div className={styles.featureGrid}>
          {features.map(({ number, icon: Icon, title, description }) => (
            <article className={styles.featureCard} key={number}>
              <span className={styles.featureNumber}>{number}</span>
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

        <p className={styles.featureFootnote}>
          <CheckCircle2 size={16} aria-hidden="true" />
          A hozzáférések és a műveletek felhasználói jogosultságokhoz igazodnak.
        </p>
      </div>
    </section>
  )
}
