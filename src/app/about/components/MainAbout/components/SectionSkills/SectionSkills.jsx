import { motion } from "framer-motion";
import styles from "./style.module.scss";
import { about } from "@/app/assets/info";

const SectionSkills = () => {
  return (
    <article className={styles.containerSkills}>
      <header className={styles.title}>
        <h3>Specialized in</h3>
        <motion.span
          animate={{ opacity: [0, 1] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            repeatType: "reverse",
          }}>
          .
        </motion.span>
        <motion.span
          animate={{ opacity: [0, 1] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            repeatType: "reverse",
            delay: 0.2,
          }}>
          .
        </motion.span>
        <motion.span
          animate={{ opacity: [0, 1] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            repeatType: "reverse",
            delay: 0.4,
          }}>
          .
        </motion.span>
      </header>
      <section className={styles.details}>
        <article className={styles.details__section}>
          <h2 className={styles.role}>01</h2>
          <div className={styles.strip}></div>
          <li className={styles.role__detail}>
            <h4>{about.about_me.specialized_in[0].area}</h4>
            <p>
              {about.about_me.specialized_in[0].description}
            </p>
          </li>
          <div className={styles.stripMobile}></div>
        </article>
        <div className={styles.details__section}>
          <h2 className={styles.role}>02</h2>
          <div className={styles.strip}></div>
          <li className={styles.role__detail}>
            <h4>{about.about_me.specialized_in[1].area}</h4>
            <p>
              {about.about_me.specialized_in[1].description}
            </p>
          </li>
          <div className={styles.stripMobile}></div>
        </div>
        <div className={styles.details__section}>
          <h2 className={styles.role}>03</h2>
          <div className={styles.strip}></div>
          <li className={styles.role__detail}>
            <h4>{about.about_me.specialized_in[2].area}</h4>
            <p>
              {about.about_me.specialized_in[2].description}
            </p>
          </li>
          <div className={styles.stripMobile}></div>
        </div>
      </section>
    </article>
  );
};

export default SectionSkills;
