import { projectTitleById, traits } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import TransitionLink from "@/components/transition/TransitionLink";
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

                {/* 根拠の作品へのリンク。/works#id へ遷移し、Works 側で該当作品がハイライトされる */}
                <div className={styles.evidence}>
                  <span className={styles.evidenceLabel}>根拠となる作品</span>
                  {trait.evidence.map((id) => (
                    <TransitionLink
                      key={id}
                      href={`/works#${id}`}
                      className={styles.evidenceLink}
                    >
                      {projectTitleById[id]}
                    </TransitionLink>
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
