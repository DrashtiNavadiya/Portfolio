import styles from "./style.module.scss";
import Image from "next/image";
import Rounded from "../../common/RoundedButton";
import Link from "next/link";
import { personal_info } from "@/app/assets/info";

export default function Contact() {
  const handleWhatsAppClick = () => {
    const phone = personal_info.phone.slice(4);
    window.open(`https://wa.me/${phone}`, "_blank");
  };

  return (
    <section className={styles.contact}>
      <article className={styles.body}>
        <div className={styles.title}>
          <span>
            <div className={styles.imageContainer}>
              <Image
                loading="lazy"
                fill={true}
                alt={"Contact Image"}
                src={`/images/background.jpg`}
              />
            </div>
            <h2>Let's Work</h2>
          </span>
          <h2>Together</h2>
          <div className={styles.buttonContainer}>
            <Link href="/contact">
              <Rounded backgroundColor={"#334BD3"} className={styles.button}>
                <p>Contact Me</p>
              </Rounded>
            </Link>
          </div>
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
              <h3>Social Networks</h3>
              <Link href={`${personal_info.social_media.github}`} target="_blank">
                Github
              </Link>
            </span>
            <Link
              href={`${personal_info.social_media.linkedin}/`}
              target="_blank">
              Linkedin
            </Link>
            <Link
              href={`${personal_info.social_media.instagram}/`}
              target="_blank">
              Instagram
            </Link>
            <Link href={`${personal_info.social_media.twitter}`} target="_blank">
              Twitter
            </Link>
          </div>
        </footer>
      </article>
    </section>
  );
}
