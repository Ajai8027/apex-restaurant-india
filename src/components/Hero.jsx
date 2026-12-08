import React from 'react';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>SEASONAL INDIAN KITCHEN</p>
          <h1 id="hero-title" className={styles.title}>
            Good food. Better together.
          </h1>
          <p className={styles.lead}>
            Fresh seasonal plates, familiar flavours and a table for every occasion.
          </p>
          <a className={styles.cta} href="#registration">
            Join the table
          </a>
        </div>

        <div className={styles.media}>
          <img
            src="/assets/images/hero.svg"
            alt="An illustrated seasonal Indian thali with rice, vegetables, chutneys and fresh herbs."
            width="640"
            height="440"
            loading="eager"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
