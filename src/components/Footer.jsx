import React from 'react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.brand}>Apex Restaurant • Seasonal Indian kitchen</p>

        <nav className={styles.nav} aria-label="Footer">
          <ul className={styles.navList}>
            <li>
              <a href="#registration">Menu updates</a>
            </li>
            <li>
              <a href="#privacy">Privacy</a>
            </li>
          </ul>
        </nav>

        <p id="privacy" className={styles.privacy} tabIndex={-1}>
          This preview validates sample input locally; no registration data is stored or sent.
        </p>
      </div>
    </footer>
  );
}
