import React, { useEffect, useRef, useState } from 'react';
import styles from './Header.module.css';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a className={styles.brand} href="#main">
          <img src="/assets/images/logo.svg" alt="Apex Restaurant" width="240" height="64" />
        </a>

        <button
          type="button"
          ref={toggleRef}
          className={styles.toggle}
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className={styles.toggleIcon} aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>Menu</span>
        </button>

        <nav
          id="primary-navigation"
          className={styles.nav}
          data-open={isOpen ? 'true' : 'false'}
          aria-label="Primary"
        >
          <ul className={styles.navList}>
            <li>
              <a href="#menu" onClick={() => setIsOpen(false)}>
                Menu
              </a>
            </li>
            <li>
              <a href="#registration" onClick={() => setIsOpen(false)}>
                Join the table
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
