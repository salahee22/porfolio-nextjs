"use client";
import styles from "@/styles/about.module.css";
 
const timeline = [
  {
    year: "2026",
    role: "GoMyCode Graduate",
    company: "GoMyCode Bootcamp",
    desc: "Completed intensive full-stack web development training. Learned React, Node.js, MongoDB, and modern JS ecosystem tools.",
  },
  {
    year: "2026",
    role: "Team Project",
    company: "Area 51 — MERN Stack",
    desc: "Built a full-stack MERN application as part of a team. Handled backend routes, MongoDB schemas, and REST API integration.",
  },
];
 
const skills = [
  { name: "JavaScript",    level: 80 },
  { name: "TypeScript",    level: 25 },
  { name: "React",         level: 70 },
  { name: "Next.js",       level: 60 },
  { name: "MongoDB",       level: 65 },
  { name: "CSS / Tailwind",level: 75 },
];
 
const info = [
  { label: "Location", value: "Cheraga, Algiers" },
  { label: "Training",  value: "GoMyCode" },
  { label: "Level",     value: "Junior Developer" },
  { label: "GitHub",    value: "@salahee22" },
  { label: "Status",    value: "Open to Work" },
];
 
export default function About() {
  return (
    <div className={styles.page}>
      <div className={styles.orbGreen} />
      <div className={styles.orbWine} />
 
      <div className={styles.inner}>
        <p className={styles.label}>About Me</p>
        <h1 className={`font-display ${styles.pageTitle}`}>
          Still learning,<br />
          <em className={styles.pageTitleAccent}>always building</em>
        </h1>
 
        <div className={styles.grid}>
          {/* ── Left ── */}
          <div>
            
 
            {info.map((item) => (
              <div key={item.label} className={styles.infoRow}>
                <span className={styles.infoLabel}>{item.label}</span>
                <span className={styles.infoValue}>{item.value}</span>
              </div>
            ))}
          </div>
 
          {/* ── Right ── */}
          <div>
            <p className={styles.bio}>
              Hey — I'm Yasser, a junior developer from Cheraga, Algiers. I graduated from GoMyCode's bootcamp where I built my foundation in full-stack web development, working on real projects from scratch.
            </p>
            <p className={styles.bio}>
              I'm still early in my journey, but I learn fast and I love building things. I've shipped projects solo and in collaboration with teammates. Every project teaches me something new — that's the part I enjoy most.
            </p>
 
            <p className={styles.subLabel}>Skills</p>
            <div className={styles.skillsBlock}>
              {skills.map((s) => (
                <div key={s.name} className={styles.skillRow}>
                  <div className={styles.skillMeta}>
                    <span className={styles.skillName}>{s.name}</span>
                    <span className={styles.skillPct}>{s.level}%</span>
                  </div>
                  <div className={styles.skillTrack}>
                    <div className={styles.skillFill} style={{ width: `${s.level}%` }} />
                  </div>
                </div>
              ))}
            </div>
 
            <p className={styles.subLabel}>Journey</p>
            {timeline.map((item, i) => (
              <div key={i} className={styles.timelineItem}>
                <div className={styles.timelineDotCol}>
                  <div className={`${styles.dot} ${i === 0 ? styles.dotActive : styles.dotDefault}`} />
                  {i < timeline.length - 1 && <div className={styles.timelineLine} />}
                </div>
                <div>
                  <span className={styles.timelineYear}>{item.year}</span>
                  <h3 className={`font-heading ${styles.timelineRole}`}>{item.role}</h3>
                  <span className={styles.timelineCompany}>{item.company}</span>
                  <p className={styles.timelineDesc}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}