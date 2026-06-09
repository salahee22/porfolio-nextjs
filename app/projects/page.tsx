"use client";
import { useState } from "react";
import styles from "@/styles/projects.module.css";

const projects = [
  {
    id: 1,
    category: "collab",
    title: "Area 51",
    tech: ["React", "Node.js", "MongoDB", "Express"],
    desc: "A collaborative full-stack MERN application built as a team project during GoMyCode training. Handled backend routes, MongoDB schemas, and REST API integration.",
    github: "https://github.com/salahee22/area51",
  },
  {
    id: 2,
    category: "solo",
    title: "Goku Card",
    tech: ["HTML", "CSS", "JavaScript"],
    desc: "An interactive Dragon Ball character card with smooth CSS animations, hover effects, and a clean responsive layout. Pure frontend — no framework.",
    github: "https://github.com/salahee22/goku-card",
  },
];

const filters = ["all", "solo", "collab"];

export default function Projects() {
  const [active, setActive] = useState("all");
  const filtered = active === "all" ? projects : projects.filter((p) => p.category === active);

  return (
    <div className={styles.page}>
      <div className={styles.orbWine} />
      <div className={styles.orbGreen} />

      <div className={styles.inner}>
        <p className={styles.label}>Portfolio</p>

        <div className={styles.header}>
          <h1 className={`font-display ${styles.pageTitle}`}>
            My<br /><em className={styles.pageTitleAccent}>Projects</em>
          </h1>

          <div className={`glass ${styles.filterGroup}`}>
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`${styles.filterBtn} ${active === f ? styles.filterBtnActive : ""}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.grid}>
          {filtered.map((p) => (
            <article key={p.id} className={styles.card}>
              <div className={styles.cardHeader}>
                <span className={`font-heading ${styles.cardTitle}`}>{p.title}</span>
                <span className={styles.cardCategory}>{p.category}</span>
              </div>

              <p className={styles.cardDesc}>{p.desc}</p>

              <div className={styles.techRow}>
                {p.tech.map((t) => (
                  <span key={t} className={styles.techChip}>{t}</span>
                ))}
              </div>

              <div className={styles.cardFooter}>
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.cardLink}
                >
                  View on GitHub →
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className={`glass ${styles.moreBanner}`}>
          <p className={styles.morePara}>
            More projects on the way — I'm always building something new.
          </p>
          <a
            href="https://github.com/salahee22"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.moreLink}
          >
            Follow on GitHub →
          </a>
        </div>
      </div>
    </div>
  );
}
