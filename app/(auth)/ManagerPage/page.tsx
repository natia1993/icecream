'use client';
import { useState } from 'react';
import React from 'react';
import styles from "../styles/Manager1.module.css";
import Link from 'next/link';
import Mainsec from '../manager-sections/mainSection/mainsec';
import ManagerProduction from '../manager-sections/Production/ManagerProduction';
import Inventar from '../manager-sections/Inventar/Inventar';
import Ganaxleba from '../manager-sections/Update/Ganaxleba';


export default function Page() {
  const [activeSection, setActiveSection] = useState<string>("main");  // default section is 'main'
  const [showMessage, setShowMessage] = useState(false);

  function handleSectionClick(section: string) {
    if (activeSection !== section) {
      setActiveSection(section);  // Change the active section
    }
  }

  function toggleMessage() {
    setShowMessage(!showMessage);
  }

  return (
    <div className={styles.body}>
      <header className={styles.color}>
        <div>მენეჯერი</div>
        <div><Link className={styles.ukan} href="/">გამოსვლა</Link></div>
      </header>

      <div className={styles.parentdafa}>
        {/* სახლის აიკონი */}
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="15" viewBox="0 0 14 15" fill="none">
          <path d="M1 5.22233L7 0.555664L13 5.22233V12.5557C13 12.9093 12.8595 13.2484 12.6095 13.4985C12.3594 13.7485 12.0203 13.889 11.6667 13.889H2.33333C1.97971 13.889 1.64057 13.7485 1.39052 13.4985C1.14048 13.2484 1 12.9093 1 12.5557V5.22233Z" stroke="#04A4C5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M5.00012 13.8893V7.2226H9.00012V13.8893" stroke="#04A4C5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span className={styles.dafa}>დაფა</span>
      </div>

      <section className={styles.mainSection}>
        <section className={styles.section}>
          <div className={styles.flex}>
            {/* Main section button */}
            <div
              className={`${styles.incontainer} ${activeSection === 'main' ? styles.active : ''}`}
              onClick={() => handleSectionClick("main")}
            >
              <span>მთავარი</span>
            </div>

            {/* Production section button */}
            <div className={`${styles.incontainer} ${activeSection === 'production' ? styles.active : ''}`}
              onClick={() => handleSectionClick("production")}>
              <span>წარმოებების მართვა</span>
            </div>

            {/* Inventory management button */}
            <div className={`${styles.incontainer} ${activeSection === 'management' ? styles.active : ''}`}
              onClick={() => handleSectionClick("management")}>
              <span>ინვენტარის მართვა</span>
            </div>

            {/* Status update button */}
            <div className={`${styles.incontainer} ${activeSection === 'update' ? styles.active : ''}`}
              onClick={() => handleSectionClick("update")}>
              <span>სტატუსების განახლება</span>
            </div>
          </div>
        </section>

        {/* If 'main' is the active section, render the Mainsec component */}
        {activeSection === 'main' && (
          <Mainsec toggleMessage={toggleMessage} showMessage={showMessage} />
        )}
        
        {/* If 'production' is the active section, render the ManagerProduction component */}
        {activeSection === 'production' && (
          <ManagerProduction />
          
        )}
         {activeSection === 'management' && (
            <Inventar />
          )}
           {activeSection === 'update' && (
             <Ganaxleba/>
          )}

      </section>
    </div>
  );
}
