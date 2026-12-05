import { Clapperboard } from "lucide-react"
import styles from "./ftv-sync-brand.module.css"

interface FTVSyncBrandProps {
  tone?: "default" | "inverse"
}

export function FTVSyncBrand({ tone = "default" }: FTVSyncBrandProps) {
  return (
    <span className={`${styles.brand} ${tone === "inverse" ? styles.inverse : ""}`}>
      <Clapperboard className={styles.icon} aria-hidden="true" />
      <span className={styles.ftv}>FTV</span>
      <span className={styles.sync}>Sync</span>
    </span>
  )
}
