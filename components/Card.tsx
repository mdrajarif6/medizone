import React from 'react';
import styles from './Card.module.css';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  glass?: boolean;
}

export function Card({ children, className = '', glass = false }: CardProps) {
  return (
    <div className={`${styles.card} ${glass ? styles.glass : ''} ${className}`}>
      {children}
    </div>
  );
}
