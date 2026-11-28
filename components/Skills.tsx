import { skillWords, skills } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import styles from "./Sections.module.css";

export function Skills() {
  // 同じ内容を2回並べて、-50% 移動で継ぎ目なくループさせる
  const loop = [...skillWords, ...skillWords];

  return (
    <section className={styles.skills} id="skills">
      <div className="wrap">
        <Reveal>
          <div className="eyebrow">Skills</div>
        </Reveal>
        <Reveal delay={1}>
          <h2 className="title">Toolbox</h2>
        </Reveal>
      </div>

      <Reveal className={styles.marquee}>
        <div className={styles.marqueeTrack}>
          {loop.map((word, i) => (
            <span key={`${word}-${i}`}>{word}</span>
          ))}
        </div>
      </Reveal>

      <div className={`wrap ${styles.skillGrid}`}>
        {skills.map((skill, i) => (
          <Reveal key={skill.no} delay={i as 0 | 1 | 2}>
            <div className={styles.card}>
              <div className={styles.ic}>{skill.no}</div>
              <h4>{skill.title}</h4>
              <p>{skill.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
