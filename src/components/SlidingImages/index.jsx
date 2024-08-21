import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import styles from "./style.module.scss";
import Image from "next/image";
import { useMediaQuery } from "react-responsive";
import SlideSmall from "./SlideSmall";
import { projects } from "@/app/assets/data";

const slider1 = projects.slice(0, 4).map((project) => ({
  color: project.color,
  src: project.src,
}));

const slider2 = projects.slice(4, 8).map((project) => ({
  color: project.color,
  src: project.src,
}));


export default function Index() {
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end start"],
    touch: {
      enabled: true,
      sensitivity: 0.5,
      touchMultiplier: 2,
    },
  });

  const x1 = useTransform(scrollYProgress, [0, 1], [0, 250]);
  const x2 = useTransform(scrollYProgress, [0, 1], [0, -250]);
  const height = useTransform(scrollYProgress, [0, 1], [50, 0]);

  return (
    <>
      {isMobile ? (
        <SlideSmall />
      ) : (
        <section ref={container} className={styles.slidingImages}>
          <motion.div style={{ x: x1 }} className={styles.slider}>
            {slider1.map((project, index) => {
              return (
                <div
                  key={index}
                  className={styles.project}
                  style={{ backgroundColor: project.color }}>
                  <div className={styles.imageContainer}>
                    <Image
                      fill={true}
                      alt={"image"}
                      src={`${project.src}`}
                    />
                  </div>
                </div>
              );
            })}
          </motion.div>
          <motion.div style={{ x: x2 }} className={styles.slider}>
            {slider2.map((project, index) => {
              return (
                <div
                  key={index}
                  className={styles.project}
                  style={{ backgroundColor: project.color }}>
                  <div key={index} className={styles.imageContainer}>
                    <Image  
                      fill={true}
                      alt={"image"}
                      src={`${project.src}`}
                    />
                  </div>
                </div>
              );
            })}
          </motion.div>
          <motion.div style={{ height }} className={styles.circleContainer}>
            <div className={styles.circle}></div>
          </motion.div>
        </section>
      )}
    </>
  );
}
