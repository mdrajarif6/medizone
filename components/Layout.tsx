import React from 'react';
import styles from './Layout.module.css';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <div className={styles.brand}>
          <div className={styles.brandIcon}>+</div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>MediCare</h2>
        </div>
        
        <nav className={styles.nav}>
          <a href="#" className={`${styles.navItem} ${styles.active}`}>
            <span style={{ fontSize: '1.2rem' }}>⊞</span> Dashboard
          </a>
          <a href="#" className={styles.navItem}>
            <span style={{ fontSize: '1.2rem' }}>👥</span> Patients
          </a>
          <a href="#" className={styles.navItem}>
            <span style={{ fontSize: '1.2rem' }}>📅</span> Appointments
          </a>
          <a href="#" className={styles.navItem}>
            <span style={{ fontSize: '1.2rem' }}>📁</span> Reports
          </a>
          <a href="#" className={styles.navItem}>
            <span style={{ fontSize: '1.2rem' }}>⚙️</span> Settings
          </a>
        </nav>
      </aside>
      
      <main className={styles.main}>
        <header className={styles.header}>
          <h1 className="heading-2">Dashboard Overview</h1>
          <div className={styles.profile}>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: 0 }}>Dr. Sarah Jenkins</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: 0 }}>Chief Medical Officer</p>
            </div>
            <div className={styles.avatar}>SJ</div>
          </div>
        </header>
        <div className={styles.content}>
          {children}
        </div>
      </main>
    </div>
  );
}
