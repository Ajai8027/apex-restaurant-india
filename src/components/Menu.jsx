import React from 'react';
import menu from '../menu.json';
import styles from './Menu.module.css';

const priceFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export default function Menu() {
  return (
    <section id="menu" className={styles.section} aria-labelledby="menu-title">
      <div className={styles.inner}>
        <h2 id="menu-title" className={styles.title}>
          From our kitchen.
        </h2>

        <div className={styles.grid}>
          {menu.map((item) => (
            <article key={item.id} className={styles.card}>
              <div className={styles.media}>
                <img
                  src={`${import.meta.env.BASE_URL}${item.image}`}
                  alt={`Illustration of ${item.name}: ${item.description}`}
                  width="480"
                  height="290"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className={styles.body}>
                <h3 className={styles.name}>{item.name}</h3>
                <p className={styles.description}>{item.description}</p>
                <p className={styles.price}>{priceFormatter.format(item.price_inr)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
