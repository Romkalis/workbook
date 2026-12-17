'use client';

import type { ReactNode } from 'react';
import styles from './NavToggle.module.css';

interface Props {
  open: boolean;
  onToggle: () => void;
  /** Подпись для скринридера, если видимого текста у кнопки нет */
  label?: string;
  children?: ReactNode;
}

/** Кнопка со стрелкой, которая раскрывает и сворачивает ветку оглавления. */
export function NavToggle({ open, onToggle, label, children }: Props) {
  return (
    <button type="button" className={styles.toggle} aria-expanded={open} aria-label={label} onClick={onToggle}>
      {children}
      <span className={styles.arrow} aria-hidden="true" />
    </button>
  );
}
