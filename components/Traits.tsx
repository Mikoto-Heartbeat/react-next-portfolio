import { projectTitleById, traits } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import styles from "./Sections.module.css";

export function Traits() {
  return (
    <section className={styles.traits} id="traits">
      <div className="wrap">
        <Reveal>
          <div className="eyebrow">Traits</div>
        </Reveal>
        <Reveal delay={1}>
          <h2 className="title">What drives me</h2>
        </Reveal>

        <div className={styles.traitGrid}>
          {traits.map((trait, i) => (
            <Reveal key={trait.id} delay={i as 0 | 1 | 2 | 3}>
              <div className={styles.trait}>
                <div className={styles.traitHead}>
                  <span className={styles.traitNo}>{trait.no}</span>
                  <span className={styles.traitEn}>{trait.en}</span>
                </div>
                <h3 className={styles.traitName}>{trait.name}</h3>
                <p className={styles.traitText}>{trait.text}</p>

                {/* 根拠の作品へのリンク。#id で Works の該当作品へ飛び、:target でハイライトされる */}
                <div className={styles.evidence}>
                  <span className={styles.evidenceLabel}>根拠となる作品</span>
                  {trait.evidence.map((id) => (
                    <a key={id} href={`#${id}`} className={styles.evidenceLink}>
                      {projectTitleById[id]} ↓
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
