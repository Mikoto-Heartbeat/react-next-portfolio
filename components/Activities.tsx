import { experience } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import styles from "./Sections.module.css";

export function Experience() {
  return (
    <section className={styles.exp} id="experience">
      <div className="wrap">
        <Reveal>
          <div className={`eyebrow ${styles.expEyebrow}`}>Experience</div>
        </Reveal>
        <Reveal delay={1}>
          <h2 className="title">Journey</h2>
        </Reveal>

        <div className={styles.timeline}>
          {experience.map((item) => (
            <Reveal key={item.period}>
              <div className={styles.row}>
                <div className={styles.year}>{item.period}</div>
                <div>
                  <h4>{item.title}</h4>
                  <small>{item.org}</small>
                </div>
                <p>{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
