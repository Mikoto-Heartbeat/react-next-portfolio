import { aboutParagraphs, photos, stats } from "@/data/portfolio";
import { ParallaxImage } from "./ParallaxImage";
import { Reveal } from "./Reveal";
import styles from "./Sections.module.css";

export function About() {
  return (
    <section className={styles.about} id="about">
      <div className={`wrap ${styles.aboutGrid}`}>
        <Reveal>
          <ParallaxImage
            photo={photos.portrait}
            amount={10}
            sizes="(max-width: 900px) 100vw, 480px"
            className={styles.portrait}
          />
        </Reveal>

        <div>
          <Reveal>
            <div className="eyebrow">About</div>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="title">
              考え抜いて、
              <br />
              動くものにする。
            </h2>
          </Reveal>
          {aboutParagraphs.map((text) => (
            <Reveal key={text} delay={2}>
              <p className={styles.aboutText}>{text}</p>
            </Reveal>
          ))}
          <Reveal delay={3}>
            <div className={styles.stats}>
              {stats.map((s) => (
                <div key={s.label} className={styles.stat}>
                  <b>{s.value}</b>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
