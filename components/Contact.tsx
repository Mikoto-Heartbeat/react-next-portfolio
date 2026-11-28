import { profile } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import styles from "./Sections.module.css";

export function Contact() {
  return (
    <section className={styles.contact} id="contact">
      <div className="wrap">
        <Reveal>
          <div className={`eyebrow ${styles.contactEyebrow}`}>Contact</div>
        </Reveal>
        <Reveal delay={1}>
          <h2 className={styles.contactTitle}>
            Let’s build
            <br />
            something <em>together.</em>
          </h2>
        </Reveal>
        <Reveal delay={2}>
          <p className={styles.contactText}>
            お仕事のご相談、共同研究、登壇のご依頼など、お気軽にご連絡ください。
          </p>
        </Reveal>
        <Reveal delay={3}>
          <a href={`mailto:${profile.email}`} className={styles.mail}>
            {profile.email}
          </a>
          <div className={styles.social}>
            {profile.socials.map((s) => (
              <a key={s.label} href={s.href}>
                {s.label}
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
