"use client";
import styles from "./style.module.scss";
import { AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { useMediaQuery } from "react-responsive";
import { Contact, CurveFooter, Footer, LoaderPage } from "@/components/index";
import { HeaderAbout, MainAbout, DescriptionAbout } from "./components/";
import { personal_info } from "../assets/info";

const About = () => {
  const [isLoading, setIsLoading] = useState(true);
  const isMobile = useMediaQuery({ maxWidth: 520 });

  useEffect(() => {
    document.title = "About me - " + personal_info.first + " " + personal_info.last;
    setTimeout(() => {
      setIsLoading(false);
      document.body.style.cursor = "default";
      window.scrollTo(0, 0);
    }, 700);
  }, []);

  return (
    <>
      <AnimatePresence>
        {isLoading && <LoaderPage pageName="About me" />}
      </AnimatePresence>
      <section className={styles.about}>
        <HeaderAbout />
        <MainAbout />
        <DescriptionAbout />
        <CurveFooter />
        {isMobile ? <Footer /> : <Contact />}
      </section>
    </>
  );
};

export default About;
