import React from 'react';
import styles from './page.module.css';
import { Button } from '../components/Button';
import Link from 'next/link';

export default function Home() {
  return (
    <main className={styles.hero}>
      <div className={styles.heroContent}>
        <div style={{ marginBottom: '1.5rem' }}>
          <span style={{ fontSize: '3.5rem' }}>⚕️</span>
        </div>
        <h1 className={styles.title}>
          Modern Healthcare, <br />
          <span style={{ color: 'var(--primary)' }}>Elevated.</span>
        </h1>
        <p className={styles.subtitle}>
          Experience world-class medical care with our state-of-the-art facility. 
          Book appointments, access your medical records, and manage your health seamlessly.
        </p>
        
        <div className={styles.actions}>
          <Link href="/booking">
            <Button variant="primary" className={styles.actionButton}>
              Book an Appointment
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button variant="outline" className={styles.actionButton}>
              Staff Portal
            </Button>
          </Link>
        </div>

        <div className={styles.features}>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>📅</div>
            <h3 className={styles.featureTitle}>Easy Scheduling</h3>
            <p className={styles.featureDesc}>Book visits and diagnostic tests instantly online without waiting on hold.</p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>🩺</div>
            <h3 className={styles.featureTitle}>Expert Specialists</h3>
            <p className={styles.featureDesc}>Get access to top-rated, board-certified doctors across all major medical departments.</p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>📱</div>
            <h3 className={styles.featureTitle}>Digital Records</h3>
            <p className={styles.featureDesc}>View your test results, prescriptions, and full medical history securely from any device.</p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>🧪</div>
            <h3 className={styles.featureTitle}>Advanced Diagnostics</h3>
            <p className={styles.featureDesc}>In-house laboratory and imaging centers for rapid, highly accurate test results.</p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>💻</div>
            <h3 className={styles.featureTitle}>Telemedicine</h3>
            <p className={styles.featureDesc}>Consult with our healthcare professionals from the comfort and safety of your own home.</p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>🛡️</div>
            <h3 className={styles.featureTitle}>Insurance Support</h3>
            <p className={styles.featureDesc}>We accept all major insurance plans and provide dedicated billing assistance.</p>
          </div>
        </div>
      </div>
    </main>
  );
}
