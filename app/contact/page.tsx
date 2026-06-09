"use client";
import { useState } from "react";
import styles from "@/styles/contact.module.css";
 
export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
 
  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) return;
    setStatus("sending");
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("sent");
  };
 
  const socials = [
    { name: "GitHub",   href: "https://github.com/salahee22",               handle: "@salahee22" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/yasser-salaheddine-377016282/", handle: "Yasser Salaheddine" },
  ];
 
  const info = [
    { label: "Email",    value: "salaheddineyasser01@gmail.com" },
    { label: "Location", value: "Cheraga, Algiers" },
    { label: "Level",    value: "Junior Developer" },
    { label: "Response", value: "< 24h" },
  ];
 
  return (
    <div className={styles.page}>
      <div className={styles.orbGreen} />
      <div className={styles.orbWine} />
 
      <div className={styles.inner}>
        <p className={styles.label}>Let's Talk</p>
        <h1 className={`font-display ${styles.pageTitle}`}>
          Get in<br />
          <em className={styles.pageTitleAccent}>Touch</em>
        </h1>
 
        <div className={styles.grid}>
          {/* ── Info col ── */}
          <div>
            <p className={styles.infoPara}>
              I'm open to opportunities, collaborations, and interesting projects. Whether you want to work together or just say hello — I'll get back to you quickly.
            </p>
 
            {info.map((item) => (
              <div key={item.label} className={styles.infoRow}>
                <span className={styles.infoLabel}>{item.label}</span>
                <span className={styles.infoValue}>{item.value}</span>
              </div>
            ))}
 
            <div className={styles.socialBlock}>
              <p className={styles.subLabel}>Find me on</p>
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`glass ${styles.socialLink}`}
                >
                  <span className={styles.socialName}>{s.name}</span>
                  <span className={styles.socialHandle}>{s.handle} →</span>
                </a>
              ))}
            </div>
          </div>
 
          {/* ── Form col ── */}
          {status === "sent" ? (
            <div className={`glass ${styles.sentBox}`}>
              <span className={styles.sentIcon}>✦</span>
              <h2 className={`font-display ${styles.sentTitle}`}>Message Sent!</h2>
              <p className={styles.sentPara}>Thanks for reaching out. I'll get back to you soon.</p>
              <button
                className={styles.sentBtn}
                onClick={() => { setStatus("idle"); setForm({ name: "", email: "", message: "" }); }}
              >
                Send Another
              </button>
            </div>
          ) : (
            <div className={styles.fieldGroup}>
              <div className={styles.twoCol}>
                <div>
                  <label className={styles.fieldLabel}>Name *</label>
                  <input
                    className={styles.input}
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className={styles.fieldLabel}>Email *</label>
                  <input
                    type="email"
                    className={styles.input}
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              <div>
                <label className={styles.fieldLabel}>Message *</label>
                <textarea
                  className={styles.textarea}
                  rows={8}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Tell me about your project or idea..."
                />
              </div>
              <button
                className={styles.submitBtn}
                onClick={handleSubmit}
                disabled={status === "sending"}
              >
                {status === "sending" ? "Sending..." : "Send Message →"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}