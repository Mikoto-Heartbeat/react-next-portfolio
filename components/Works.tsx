import { projects, traitNameById } from "@/data/portfolio";
import { ParallaxImage } from "./ParallaxImage";
import { Reveal } from "./Reveal";
import styles from "./Sections.module.css";

export function Works() {
  return (
    <section className={styles.works} id="works">
      <div className="wrap">
        <div className={styles.worksHead}>
          <Reveal>
            <div className="eyebrow">Selected Works</div>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="title">Projects</h2>
          </Reveal>
        </div>

        {projects.map((project, index) => (
          <article
            key={project.id}
            id={project.id}
            className={
              index % 2 === 1 ? `${styles.work} ${styles.flip}` : styles.work
            }
          >
            <Reveal className={styles.workMedia}>
              <ParallaxImage
                photo={project.photo}
                amount={14}
                sizes="(max-width: 900px) 100vw, 700px"
                className={styles.workFrame}
              />
            </Reveal>

            <Reveal delay={1}>
              <div className={styles.num}>{project.num}</div>
              {/* この作品が裏付けている人柄の特徴 */}
              <div className={styles.traitTags}>
                {project.traits.map((id) => (
                  <a key={id} href="#traits">
                    # {traitNameById[id]}
                  </a>
                ))}
              </div>
              <h3 className={styles.workTitle}>{project.title}</h3>
              <div className={styles.jp}>{project.jp}</div>
              <p className={styles.workText}>{project.description}</p>
              <div className={styles.tags}>
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <a href={project.href} className={styles.more}>
                Case study →
              </a>
            </Reveal>
          </article>
        ))}
      </div>
    </section>
  );
}
