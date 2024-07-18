import styles from "./style.module.scss";
import Magnetic from "@/common/Magnetic";
import Link from "next/link";
import { motion } from "framer-motion";
import { slide } from "@/app/assets/anim";
import { personal_info } from "@/app/assets/info";

const ContactDetails = () => {
  const handleWhatsAppClick = () => {
    const phone = personal_info.phone.slice(4);
    window.open(`https://wa.me/${phone}`, "_blank");
  };

  const anim = (variants) => {
    return {
      initial: "initial",

      animate: "enter",

      exit: "exit",

      variants,
    };
  };

  return (
    <motion.section
      {...anim(slide)}
      className="order-1 px-4 text-white md:order-2 md:px-14 lg:px-28 pt-44">
      <h3 className="mb-4 text-xl italic uppercase text-gray-200/50">
        Contact details
      </h3>
      <article className={styles.containerDetails}>
        <Magnetic>
          <Link href={`mailto:${personal_info.email}`}>
            {personal_info.email}
          </Link>
        </Magnetic>
        <Magnetic>
          <p onClick={handleWhatsAppClick}>{personal_info.phone}</p>
        </Magnetic>
      </article>
      <article className={styles.containerDetails}>
        <h3 className="mt-20 text-xl italic uppercase text-gray-200/50">
          Social Media
        </h3>
        <Magnetic>
          <Link href={`${personal_info.social_media.github}`} target="_blank">
            Github
          </Link>
        </Magnetic>
        <Magnetic>
          <Link
            href={`${personal_info.social_media.linkedin}/`}
            target="_blank">
            Linkedin
          </Link>
        </Magnetic>
        <Magnetic>
          <Link
            href={`${personal_info.social_media.instagram}/`}
            target="_blank">
            Instagram
          </Link>
        </Magnetic>
        <Magnetic>
          <Link href={`${personal_info.social_media.twitter}`} target="_blank">
            Twitter
          </Link>
        </Magnetic>
      </article>
    </motion.section>
  );
};

export default ContactDetails;
