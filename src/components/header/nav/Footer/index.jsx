import { motion } from "framer-motion";
import styles from "./styles.module.scss";
import { menuSlide } from "../../animation";
import Link from "next/link";
import { personal_info } from "@/app/assets/info";

export default function index() {
  const itemsSocial = [
    {
      text: "Github",
      href: `${personal_info.social_media.github}`,
      target: "_blank",
    },
    {
      text: "LinkedIn",
      href: `${personal_info.social_media.linkedin}/`,
      target: "_blank",
    },
    {
      text: "Instagram",
      href: `${personal_info.social_media.instagram}/`,
      target: "_blank",
    },
    {
      text: "Twitter",
      href: `${personal_info.social_media.twitter}`,
      target: "_blank",
    },
  ];

  return (
    <motion.div
      variants={menuSlide}
      animate="enter"
      exit="exit"
      initial="initial"
      className={styles.footer}>
      {itemsSocial.map((item, index) => (
        <Link key={index} href={item.href} target={item.target}>
          {" "}
          {item.text}{" "}
        </Link>
      ))}
    </motion.div>
  );
}
