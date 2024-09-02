import styles from "./style.module.scss";
import Magnetic from "@/common/Magnetic";
import Link from "next/link";
import { personal_info } from "@/app/assets/info";

const FooterContact = () => {
  return (
    <footer className={styles.info}>
      <div>
        <span>
          <h3>Version</h3>
          <p>2024 © Edition</p>
        </span>
        <span>
          <h3>Location</h3>
          <p>{personal_info.address}</p>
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
  );
};

export default FooterContact;
