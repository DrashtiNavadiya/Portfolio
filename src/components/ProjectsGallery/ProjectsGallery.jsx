import styles from "./style.module.scss";
import Project from "./Project";
import Link from "next/link";
import Rounded from "../../common/RoundedButton";

const ProjectsGallery = () => {
  const projects = [
    {
      title1: "Paradise",
      title2: "Travel",
      src: "/images/projects/paradise.png",
      url: "/work/paradise",
    },
    {
      title1: "Share Settle",
      title2: "Share Settle",
      src: "/images/projects/shareSettle.png",
      url: "/work/shareSettle",
    },
    {
      title1: "Nomadic",
      title2: "Travel",
      src: "/images/projects/nomadic.png",
      url: "/work/nomadic",
    },
    {
      title1: "Kubernetes",
      title2: "World Places",
      src: "/images/projects/kubernetes.png",
      url: "/work/kubernetes",
    },
  ];
  return (
    <>
      <section className={styles.main}>
        <div className={styles.gallery}>
          <p className={styles.title}> Recent Work</p>
          {projects.map((project, index) => {
            return (
              <Link href={project.url} key={index}>
                <Project project={project} />
              </Link>
            );
          })}
        </div>
      </section>

      <Link href="/work" className={styles.link}>
        <Rounded>
          <p>More Work</p>
        </Rounded>
      </Link>
    </>
  );
};

export default ProjectsGallery;
