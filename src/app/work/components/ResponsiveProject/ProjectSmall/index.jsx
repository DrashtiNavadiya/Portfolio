"use client";
import React from "react";
import styles from "./style.module.scss";
import Image from "next/image";

export default function index({ index, title, manageModal, image, color }) {

  const containerStyle = {
    backgroundColor: color,
    width: '100%',
    aspectRatio: '16/9',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderRadius: '1rem',
    minHeight: '220px', // fallback for aspect-ratio unsupported browsers
    maxHeight: '320px',
  };

  return (
    <section className={styles.containerSmallProject}>
      <section
        onMouseEnter={(e) => {
          manageModal(true, index, e.clientX, e.clientY);
        }}
        onMouseLeave={(e) => {
          manageModal(false, index, e.clientX, e.clientY);
        }}
        className={styles.projectSmall}
        style={containerStyle}>
        <Image
          src={image}
          alt="Image Project"
          width={480}
          height={270}
          style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '1rem' }}
        />
      </section>
      <h2>{title}</h2>
      <p>Design and Developement</p>
    </section>
  );
}
