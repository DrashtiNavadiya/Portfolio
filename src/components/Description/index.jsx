"use client";
import styles from "./style.module.scss";
import { motion, useInView } from "framer-motion";
import { slideUp, opacity } from "./animation";
import { useRef } from "react";
import Rounded from "@/common/RoundedButton";
import Link from "next/link";
import { personal_info, about } from "@/app/assets/info";

export default function Index() {
  const phrase = about.landing_page.description_1
  const description = useRef(null);
  const isInView = useInView(description);

  return (
    <section ref={description} className={styles.description}>
      <div className={styles.body}>
        <p>
          {phrase.split(" ").map((word, index) => {
            return (
              <span key={index} className={styles.mask}>
                <motion.span
                  custom={index}
                  variants={slideUp}
                  initial="initial"
                  animate={isInView ? "open" : "closed"}>
                  {word}
                </motion.span>
              </span>
            );
          })}
        </p>
        <motion.p
          variants={opacity}
          initial="initial"
          animate={isInView ? "open" : "closed"}>
          {about.landing_page.description_2}
        </motion.p>
        <div data-scroll data-scroll-speed={0.1}>
          <Link href="/about">
            <Rounded className={styles.button}>
              <p>About Me</p>
            </Rounded>
          </Link>
        </div>
      </div>
    </section>
  );
}
