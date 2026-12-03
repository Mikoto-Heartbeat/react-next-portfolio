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
            制作物へのご感想や、インターン・共同制作のお誘いなど、GitHubからお気軽にどうぞ。
          </p>
        </Reveal>
        <Reveal delay={3}>
          <a
            href={profile.github}
            className={styles.mail}
            target="_blank"
            rel="noopener noreferrer"
          >
            github.com/Mikoto-Heartbeat
          </a>
        </Reveal>
      </div>
    </section>
  );
}
