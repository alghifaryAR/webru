'use client';

import { useCart } from '../context/CartContext';
import styles from './CartButton.module.css';

export default function CartButton() {
  const { itemCount, toggleCart } = useCart();

  return (
    <button className={styles.cartBtn} onClick={toggleCart} aria-label="Shopping Cart">
      <span className={styles.icon}>🛒</span>
      {itemCount > 0 && (
        <span className={styles.badge}>{itemCount}</span>
      )}
    </button>
  );
}
