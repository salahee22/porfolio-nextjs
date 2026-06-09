import Link from "next/link";
import styles from "@/styles/footer.module.css";

const socials = [
  { label: "GitHub",   href: "https://github.com/salahee22" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/yasser-salaheddine-377016282/" },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span className={styles.copy}>© 2026 Yasser Salaheddine</span>
      <div className={styles.links}>
        {socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            {s.label}
          </a>
        ))}
      </div>
    </footer>
  );
}
