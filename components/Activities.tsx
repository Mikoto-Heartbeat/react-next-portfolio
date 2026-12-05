import { activities } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import styles from "./Sections.module.css";

export function Activities() {
  return (
    <section className={styles.exp} id="activities">
      <div className="wrap">
        <Reveal>
          <div className={`eyebrow ${styles.expEyebrow}`}>Activities</div>
        </Reveal>
        <Reveal delay={1}>
          <h2 className="title">Beyond Code</h2>
        </Reveal>

        <div className={styles.timeline}>
          {activities.map((item) => (
            <Reveal key={item.title}>
              <div className={styles.row}>
                <div className={styles.year}>{item.label}</div>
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
