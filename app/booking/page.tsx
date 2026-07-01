import React from 'react';
import styles from './page.module.css';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import Link from 'next/link';

const diagnosticTests = [
  { id: 1, title: 'MRI Scan', desc: 'Magnetic resonance imaging for detailed internal organ checks.', icon: '🧠' },
  { id: 2, title: 'X-Ray', desc: 'Quick and painless imaging for bone and joint evaluation.', icon: '🦴' },
  { id: 3, title: 'Blood Test', desc: 'Comprehensive blood panels and pathology tests.', icon: '🩸' },
  { id: 4, title: 'Ultrasound', desc: 'High-frequency sound waves for internal imaging.', icon: '🩺' },
  { id: 5, title: 'CT Scan', desc: 'Computed tomography for detailed cross-sectional images.', icon: '🖥️' },
  { id: 6, title: 'ECG / EKG', desc: 'Electrocardiogram to check heart rhythm and electrical activity.', icon: '❤️' },
  { id: 7, title: 'Endoscopy', desc: 'Visual examination of the upper digestive tract.', icon: '🔍' },
  { id: 8, title: 'Dental Checkup', desc: 'Complete oral examination and teeth cleaning.', icon: '🦷' },
];

export default function BookingPage() {
  return (
    <div className={styles.bookingContainer}>
      <header className={styles.header}>
        <h1 className="heading-1">Book an Appointment</h1>
        <p>Select a service or diagnostic test to schedule your visit.</p>
      </header>

      <div style={{ marginBottom: '2rem' }}>
        <Link href="/">
          <Button variant="outline">← Back to Dashboard</Button>
        </Link>
      </div>

      <h2 className={`heading-2 ${styles.sectionTitle}`}>Available Diagnostic Tests</h2>
      
      <div className={styles.testGrid}>
        {diagnosticTests.map((test) => (
          <Card key={test.id} className={styles.testCard} glass>
            <div className={styles.testIcon}>{test.icon}</div>
            <h3 className={styles.testTitle}>{test.title}</h3>
            <p className={styles.testDesc}>{test.desc}</p>
            <Button variant="primary" className={styles.bookButton}>
              Select Time Slot
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
