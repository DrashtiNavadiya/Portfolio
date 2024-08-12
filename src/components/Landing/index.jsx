"use client";
import Image from "next/image";
import styles from "./styles.module.scss";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { opacity } from "./anim";
import { about, personal_info } from "@/app/assets/info";

export default function Landing() {
  const scope = useRef(null);       // wrapper for gsap.context()

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    let xPercent = 0;
    let direction = -1;
    let tick;

    const ctx = gsap.context(() => {
      const slider     = (scope.current && scope.current.querySelector(`.${styles.slider}`));
      const firstText  = (scope.current && scope.current.querySelector(`.${styles.slider} .firstText`));
      const secondText = (scope.current && scope.current.querySelector(`.${styles.slider} .secondText`));

      // Bail out if DOM not ready yet (Strict Mode first pass)
      if (!slider || !firstText || !secondText) return;

      const stTween = gsap.to(slider, {
        scrollTrigger: {
          trigger: document.documentElement,
          scrub: 0.25,
          start: 0,
          end: window.innerHeight,
          onUpdate: (e) => (direction = e.direction * -1),
        },
        x: "-=100px",
      });

      tick = () => {
        // If elements disappeared (unmount/remount), skip this frame
        if (!document.body.contains(firstText) || !document.body.contains(secondText)) return;

        if (xPercent <= -100) xPercent = 0;
        else if (xPercent > 0) xPercent = -100;

        gsap.set(firstText,  { xPercent });
        gsap.set(secondText, { xPercent });

        xPercent += 0.05 * direction;
      };

      gsap.ticker.add(tick);
    }, scope);

    return () => {
      if (tick) gsap.ticker.remove(tick);  // stop the loop
      ctx.revert();                         // kills ScrollTriggers/tweens in this scope
    };
  }, []);

  const anim = (variants) => ({ initial: "initial", animate: "enter", exit: "exit", variants });

  return (
    <section ref={scope} className={styles.landing}>
      <Image fill src={`${about.landing_page.image}`} alt="Hero Image" />
      <div className={styles.shadow} />

      <motion.div {...anim(opacity)} className={styles.sliderContainer}>
        <div className={styles.slider}>
          <p className="firstText">
            {personal_info.first} {personal_info.last} - {personal_info.role}
          </p>
          <p className="secondText">
            {personal_info.first} {personal_info.last} - {personal_info.role}
          </p>
        </div>
      </motion.div>

      <div data-scroll data-scroll-speed={0.1} className={styles.description}>
        <motion.article {...anim(opacity)}>
          <svg width="9" height="9" viewBox="0 0 9 9" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 8.5C8.27614 8.5 8.5 8.27614 8.5 8L8.5 3.5C8.5 3.22386 8.27614 3 8 3C7.72386 3 7.5 3.22386 7.5 3.5V7.5H3.5C3.22386 7.5 3 7.72386 3 8C3 8.27614 3.22386 8.5 3.5 8.5L8 8.5ZM0.646447 1.35355L7.64645 8.35355L8.35355 7.64645L1.35355 0.646447L0.646447 1.35355Z" fill="white"/>
          </svg>
          <p>{about.landing_page.position}</p>
          <p>{personal_info.first} {personal_info.last}</p>
        </motion.article>
      </div>
    </section>
  );
}
