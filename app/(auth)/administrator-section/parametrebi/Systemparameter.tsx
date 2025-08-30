import React, { useState } from 'react';
import styles from '../../styles/systemparameter.module.css';

export default function Systemparameter() {
  const [settings, setSettings] = useState({
    notifications: false,
    orderWarnings: false,
    emailUpdates: false,
  });

  // როცა ჩეკბოქსს ვაწვებით
  const handleChange = (name: string) => {
    setSettings((prev) => ({
      ...prev,
      [name]: !prev[name as keyof typeof prev],
    }));
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.headText}>პარამეტრებები/კონფიგურაცია</h1>
      <div className={styles.wrapper}>
        <div className={styles.left}>
          <label>
            სისტემური შეტყობინებები
            <input
              type="checkbox"
              checked={settings.notifications}
              onChange={() => handleChange('notifications')}
            />
          </label>
          <label>
            შეკვეთების სტატუსის გაფრთხილებები
            <input
              type="checkbox"
              checked={settings.orderWarnings}
              onChange={() => handleChange('orderWarnings')}
            />
          </label>
          <label>
            ელ.ფოსტის განახლებები
            <input
              type="checkbox"
              checked={settings.emailUpdates}
              onChange={() => handleChange('emailUpdates')}
            />
          </label>
        </div>
        <div className={styles.right}>
          <label className={styles.email}>
            ელ. ფოსტა: <span className={styles.adminmail}>administrator@icecream.ge</span>
          </label>
          <label className={styles.password}>პაროლი: ************</label>
        </div>
      </div>

      <div className={styles.platform}>
        <div>
          <h2 className={styles.text}>პლატფორმა</h2>
          <div className={styles.div}></div>
        </div>
        <p className={styles.ena}>ენა - <span>ქართული</span></p>
        <p className={styles.version}>ვერსია - <span>2.11</span></p>
        <p className={styles.update}>განახლებები - <span>12.05.2025</span></p>
      </div>
    </div>
  );
}
