"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import styles from "@/styles/navbar.module.css";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className={styles.wrapper}>
        <nav className={`${styles.pill} ${scrolled ? styles.pillScrolled : ""}`}>
          <Link href="/" className={styles.logo}>
            <span className={styles.logoText}>Y</span>
          </Link>

          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`${styles.link} ${pathname === l.href ? styles.linkActive : ""}`}
            >
              {l.label}
            </Link>
          ))}

          <button
            className={styles.hamburger}
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            <span style={{ transform: open ? "rotate(45deg) translate(4px,4px)" : "none" }} />
            <span style={{ opacity: open ? 0 : 1 }} />
            <span style={{ transform: open ? "rotate(-45deg) translate(4px,-4px)" : "none" }} />
          </button>
        </nav>
      </div>

      {open && (
        <div className={styles.dropdown}>
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`${styles.dropdownLink} ${pathname === l.href ? styles.dropdownLinkActive : ""}`}
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
