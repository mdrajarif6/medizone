import React from 'react';
import styles from './page.module.css';
import { Layout } from '../../components/Layout';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';

export default function Dashboard() {
  return (
    <Layout>
      <div className={styles.dashboard}>
        <div className={styles.statsGrid}>
          <Card className={styles.statCard}>
            <div className={styles.statHeader}>
              <span>👥</span> Total Patients
            </div>
            <div className={styles.statValue}>1,248</div>
            <div className={`${styles.statTrend} ${styles.trendUp}`}>
              ↑ 12% from last month
            </div>
          </Card>
          
          <Card className={styles.statCard}>
            <div className={styles.statHeader}>
              <span>📅</span> Today's Appointments
            </div>
            <div className={styles.statValue}>42</div>
            <div className={`${styles.statTrend} ${styles.trendUp}`}>
              ↑ 4 more than yesterday
            </div>
          </Card>
          
          <Card className={styles.statCard}>
            <div className={styles.statHeader}>
              <span>📁</span> Pending Reports
            </div>
            <div className={styles.statValue}>18</div>
            <div className={`${styles.statTrend} ${styles.trendDown}`}>
              ↓ 5% action required
            </div>
          </Card>
        </div>

        <div className={styles.appointmentsSection}>
          <div className={styles.sectionHeader}>
            <h2 className="heading-2">Upcoming Appointments</h2>
            <Button variant="primary">+ New Appointment</Button>
          </div>
          
          <div className={styles.appointmentList}>
            <div className={styles.appointmentItem}>
              <div className={styles.patientInfo}>
                <div className={styles.patientTime}>09:00 AM</div>
                <div>
                  <div className={styles.patientName}>Michael Roberts</div>
                  <div className={styles.patientReason}>General Checkup • Blood Test</div>
                </div>
              </div>
              <div className={`${styles.statusBadge} ${styles.statusConfirmed}`}>
                Confirmed
              </div>
            </div>
            
            <div className={styles.appointmentItem}>
              <div className={styles.patientInfo}>
                <div className={styles.patientTime}>09:30 AM</div>
                <div>
                  <div className={styles.patientName}>Sarah Connor</div>
                  <div className={styles.patientReason}>MRI Scan • Follow-up</div>
                </div>
              </div>
              <div className={`${styles.statusBadge} ${styles.statusPending}`}>
                Pending
              </div>
            </div>
            
            <div className={styles.appointmentItem}>
              <div className={styles.patientInfo}>
                <div className={styles.patientTime}>10:15 AM</div>
                <div>
                  <div className={styles.patientName}>James Wilson</div>
                  <div className={styles.patientReason}>Cardiology Consultation</div>
                </div>
              </div>
              <div className={`${styles.statusBadge} ${styles.statusConfirmed}`}>
                Confirmed
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
