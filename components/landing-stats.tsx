"use client"

import { useEffect, useState } from "react"
import Counter from "@/components/counter"
import { API_CONFIG } from "@/lib/config"
import styles from "@/app/landing-page.module.css"

interface PublicStats {
  recorded_filming_count: number
  reported_tavollet_count: number
  active_student_count: number
  generated_absence_count: number
  excused_absence_count: number
}

function daysSinceLaunch(now = new Date()) {
  const dateParts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Budapest",
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(now)
  const part = (type: "year" | "month" | "day") =>
    Number(dateParts.find((item) => item.type === type)?.value)
  const today = Date.UTC(part("year"), part("month") - 1, part("day"))
  const launch = Date.UTC(2025, 8, 25)

  return Math.max(0, Math.floor((today - launch) / 86_400_000))
}

function isPublicStats(value: unknown): value is PublicStats {
  if (!value || typeof value !== "object") return false

  return [
    "recorded_filming_count",
    "reported_tavollet_count",
    "active_student_count",
    "generated_absence_count",
    "excused_absence_count",
  ].every((key) => {
    const count = (value as Record<string, unknown>)[key]
    return typeof count === "number" && Number.isSafeInteger(count) && count >= 0
  })
}

const metricDefinitions = [
  { key: "recorded_filming_count", label: "rögzített forgatás" },
  { key: "reported_tavollet_count", label: "előre bejelentett távollét" },
  { key: "active_student_count", label: "aktív diák" },
  { key: "generated_absence_count", label: "forgatás miatt rögzített hiányzás" },
  { key: "excused_absence_count", label: "osztályfőnök által igazolt hiányzás" },
] as const

export function LandingStats() {
  const [stats, setStats] = useState<PublicStats | null>(null)
  const [launchDays, setLaunchDays] = useState<number | null>(null)

  useEffect(() => {
    let active = true
    const updateLaunchDays = () => setLaunchDays(daysSinceLaunch())
    const controller = new AbortController()
    const apiBase = API_CONFIG.BASE_URL.replace(/\/+$/, "")

    updateLaunchDays()
    const dayTimer = window.setInterval(updateLaunchDays, 60 * 60 * 1000)

    fetch(`${apiBase}/api/public/stats`, {
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error("A nyilvános statisztikák nem érhetők el.")
        return response.json() as Promise<unknown>
      })
      .then((payload) => {
        if (active && isPublicStats(payload)) setStats(payload)
      })
      .catch(() => {
        // Keep unavailable figures as dashes instead of inventing or showing zero values.
      })

    return () => {
      active = false
      controller.abort()
      window.clearInterval(dayTimer)
    }
  }, [])

  return (
    <section className={styles.statsSection} aria-labelledby="landing-stats-title">
      <h2 className="sr-only" id="landing-stats-title">
        Az FTV működésének számai
      </h2>
      <div className={styles.statsGrid}>
        <article className={`${styles.statItem} ${styles.launchStat}`}>
          <div className={styles.statValue}>
            {launchDays === null ? (
              <span aria-label="Betöltés">—</span>
            ) : (
              <Counter
                value={launchDays}
                locale="hu-HU"
                suffix=" napja"
                fontSize="clamp(2rem, 3.2vw, 2.8rem)"
                fontWeight={650}
                textColor="var(--primary)"
                duration={0.5}
                bounce={0.08}
                stagger={0.02}
                intro={false}
                motionBlur={false}
              />
            )}
          </div>
          <p className={styles.statLabel}>a Média Tagozat szolgálatában</p>
          <time className={styles.statDetail} dateTime="2025-09-25">
            2025. szeptember 25. óta
          </time>
        </article>

        {metricDefinitions.map(({ key, label }) => {
          const value = stats?.[key]

          return (
            <article className={styles.statItem} key={key}>
              <div className={styles.statValue}>
                {value === undefined ? (
                  <span aria-label="Nem érhető el">—</span>
                ) : (
                  <Counter
                    value={value}
                    locale="hu-HU"
                    fontSize="clamp(1.7rem, 2.7vw, 2.35rem)"
                    fontWeight={620}
                    duration={0.55}
                    bounce={0.08}
                    stagger={0.018}
                    intro={false}
                    motionBlur={false}
                  />
                )}
              </div>
              <p className={styles.statLabel}>{label}</p>
            </article>
          )
        })}
      </div>
      <p className={styles.statsNote}>
        Az adatok összesítettek. Az igazolt hiányzást az osztályfőnök jelöli;
        az FTV a forgatás miatt keletkező hiányzást rögzíti.
      </p>
    </section>
  )
}
