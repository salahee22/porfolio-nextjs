"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "@/styles/home.module.css";

const skills = [
  { name: "JavaScript", icon: "JS" },
  { name: "TypeScript",  icon: "TS" },
  { name: "React",       icon: "⚛"  },
  { name: "Next.js",     icon: "▲"  },
  { name: "MongoDB",     icon: "🍃" },
  { name: "Tailwind",    icon: "💨" },
  { name: "CSS",         icon: "#"  },
  { name: "Node.js",     icon: "⬡"  },
];

const marqueeItems = [...skills, ...skills];

export default function Home() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 80); }, []);

  return (
    <div className={styles.page}>
      {/* Ambient orbs */}
      <div className={styles.orbsContainer}>
        <div className={styles.orbGreen} />
        <div className={styles.orbWine} />
      </div>

      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={`${styles.heroInner} ${visible ? styles.visible : ""}`}>
          <p className={styles.label}>Available · Junior Developer</p>

          <h1 className={`font-display ${styles.heroTitle}`}>
            Yasser<br />
            <em className={styles.heroTitleOutline}>Salaheddine</em>
          </h1>

          <h2 className={`font-heading ${styles.heroSubtitle}`}>
            Full-Stack Developer in Progress
          </h2>

          <p className={styles.heroPara}>
            Junior dev, GoMyCode graduate — I build things for the web, break them, then build them better. Always learning, always shipping.
          </p>

          <div className={styles.btnRow}>
            <Link href="/projects" className={styles.btnPrimary}>View Projects →</Link>
            <a
              href="https://github.com/salahee22"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnSecondary}
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </section>

      {/* ── Tech Stack marquee ── */}
      <section className={styles.marqueeSection}>
        <div className={styles.marqueeFadeLeft} />
        <div className={styles.marqueeFadeRight} />

        <p className={styles.marqueeLabel}>Tech Stack</p>

        <div className={styles.marqueeTrackWrap}>
          <div className="marquee-track">
            {marqueeItems.map((s, i) => (
              <div key={i} className={styles.skillChip}>
                <span className={styles.skillIcon}>{s.icon}</span>
                <span className={styles.skillName}>{s.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured projects ── */}
      <section className={styles.projectsSection}>
        <div className={styles.sectionHeader}>
          <div>
            <p className={styles.label}>Selected Work</p>
            <h2 className={`font-display ${styles.sectionTitle}`}>My Projects</h2>
          </div>
          <Link href="/projects" className={styles.seeAll}>See All →</Link>
        </div>

        <div className={styles.grid}>
          {[
            {
              title: "Area 51",
              tech: "React · Node.js · MongoDB",
              desc: "A collaborative full-stack MERN project — built as a team at GoMyCode. Handled backend routes, MongoDB schemas, and REST API integration.",
              link: "https://github.com/salahee22/area51",
            },
            {
              title: "Goku Card",
              tech: "HTML · CSS · JavaScript",
              desc: "An interactive Dragon Ball character card with CSS animations and hover effects. Pure frontend, no framework.",
              link: "https://github.com/salahee22/goku-card",
            },
          ].map((p) => (
            <a
              key={p.title}
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.card}
            >
              <h3 className={`font-heading ${styles.cardTitle}`}>{p.title}</h3>
              <p className={styles.cardTech}>{p.tech}</p>
              <p className={styles.cardDesc}>{p.desc}</p>
              <span className={styles.cardLink}>View on GitHub →</span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
