import styles from "./styles.module.scss";
import Image from "next/image";
import Rounded from "../../common/RoundedButton";
import { useEffect, useRef } from "react";
import { useScroll, motion, useTransform } from "framer-motion";
import Link from "next/link";
import Magnetic from "@/common/Magnetic";
import  { personal_info } from "@/app/assets/info";

export default function Index() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end end"],
    touch: {
      enabled: true,
      sensitivity: 0.5,
      touchMultiplier: 2,
    },
  });

  useEffect(() => {
    container.current.style.minHeight = `${window.innerHeight}px`;
  }, []);

  const x = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const y = useTransform(scrollYProgress, [0, 1], [-500, 0]);
  const rotate = useTransform(scrollYProgress, [0, 1], [120, 90]);

  const handleWhatsAppClick = () => {
    const phone = personal_info.phone.slice(4);
    window.open(`https://wa.me/${phone}`, "_blank");
  };

  return (
    <motion.section style={{ y }} ref={container} className={styles.contact}>
      <article className={styles.body}>
        <div className={styles.title}>
          <span>
            <div className={styles.imageContainer}>
              <Image
                loading="lazy"
                fill={true}
                alt={"Image Contact"}
                src={`/images/me.png`}
              />
            </div>
            <h2>Let's Work</h2>
          </span>
          <h2>Together</h2>
          <motion.div style={{ x }} className={styles.buttonContainer}>
            <Link href="/contact">
              <Rounded backgroundColor={"#334BD3"} className={styles.button}>
                <p>Contact Me</p>
              </Rounded>
            </Link>
          </motion.div>
          <motion.svg
            style={{ rotate, scale: 2 }}
            width="9"
            height="9"
            viewBox="0 0 9 9"
            fill="none"
            xmlns="http://www.w3.org/2000/svg">
            <path
              d="M8 8.5C8.27614 8.5 8.5 8.27614 8.5 8L8.5 3.5C8.5 3.22386 8.27614 3 8 3C7.72386 3 7.5 3.22386 7.5 3.5V7.5H3.5C3.22386 7.5 3 7.72386 3 8C3 8.27614 3.22386 8.5 3.5 8.5L8 8.5ZM0.646447 1.35355L7.64645 8.35355L8.35355 7.64645L1.35355 0.646447L0.646447 1.35355Z"
              fill="white"
            />
          </motion.svg>
        </div>
        <nav className={styles.nav}>
          <Link href={`mailto:${personal_info.email}`}>
            <Rounded>
              <p>{personal_info.email}</p>
            </Rounded>
          </Link>
          <Rounded onClick={handleWhatsAppClick}>
            <p>{personal_info.phone}</p>
          </Rounded>
        </nav>
        <footer className={styles.info}>
          <div>
            <span>
              <h3>Version</h3>
              <p>2024 © Edition</p>
            </span>
            <span>
              <h3>Location</h3>
              <p>{personal_info.location} - {personal_info.country}</p>
            </span>
          </div>
          <div>
            <span>
              <h3>Socials</h3>
              <Magnetic>
                <Link href={`${personal_info.social_media.github}`} target="_blank">
                  Github
                </Link>
              </Magnetic>
            </span>
            <Magnetic>
              <Link
                href={`${personal_info.social_media.linkedin}`}
                target="_blank">
                Linkedin
              </Link>
            </Magnetic>
            <Magnetic>
              <Link
                href={`${personal_info.social_media.instagram}`}
                target="_blank">
                Instagram
              </Link>
            </Magnetic>
            <Magnetic>
              <Link href={`${personal_info.social_media.twitter}`} target="_blank">
                Twitter
              </Link>
            </Magnetic>
          </div>
        </footer>
      </article>
    </motion.section>
  );
}
