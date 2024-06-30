import styles from "./style.module.scss";
import { motion } from "framer-motion";
import Rounded from "@/common/RoundedButton";
import Link from "next/link";
import { opacity } from "@/app/assets/anim";
import { personal_info } from "@/app/assets/info";

const HeaderWork = () => {
  const anim = (variants) => {
    return {
      initial: "initial",

      animate: "enter",

      exit: "exit",

      variants,
    };
  };
  return (
    <motion.section {...anim(opacity)} className={styles.headerWork}>
      <div className={styles.content}>
        <h1>Creating web applications at the highest level</h1>
        <article className={styles.buttons}>
          <Link href={`${personal_info.social_media.github}`} target="_blank">
            <Rounded>
              <p>Github</p>
            </Rounded>
          </Link>
          <Link
            href={`${personal_info.social_media.linkedin}/`}
            target="_blank">
            <Rounded>
              <p>LinkedIn</p>
            </Rounded>
          </Link>
          <Link
            href={`${personal_info.social_media.instagram}/`}
            target="_blank">
            <Rounded>
              <p>Instagram</p>
            </Rounded>
          </Link>
        </article>
      </div>
    </motion.section>
  );
};

export default HeaderWork;
