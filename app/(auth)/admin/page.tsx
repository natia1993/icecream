'use client';
import { useState } from 'react';
import React from 'react';
import styles from "../styles/admin.module.css"
import Link from 'next/link';
import Mainsection from '../administrator-section/mainSection/Mainsection';
import ManageRole from '../administrator-section/manageRole/ManageRole';
import Systemparameter from '../administrator-section/parametrebi/Systemparameter';
import Accounting from '../administrator-section/accounting/Accounting';
// import ManagerProduction from '../manager-sections/Production/ManagerProduction';
import ManageOrder from '../administrator-section/manageOrder';
import Inventar from '../manager-sections/Inventar/Inventar';


export default function Page() {
  const [activeSection, setActiveSection] = useState<string>("main");  // default section is 'main'

  function handleSectionClick(section: string) {
    if (activeSection !== section) {
      setActiveSection(section);  // Change the active section
    }
  }
    const [clicked, setClicked]=useState<boolean>(false)
    const[showChat, setshowChat]=useState<boolean>(false)
    const[closeWindow, setCloseWindow]=useState<boolean>(false)
  
      const closeChat = () => {
     setshowChat(false);  // ეს დახურავს ჩატს
     setCloseWindow(true);  // ეს ფლაგი გადაწყვეტს, რომ ფანჯარა დახურულია
     
};

  return (
    <div className={styles.body}>
      <header className={styles.color}>
        <div>ადმინისტრატორი</div>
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
              <span>მთავარი პანელი</span>
            </div>

            {/* Roles management section button */}
            <div
              className={`${styles.incontainer} ${activeSection === 'role' ? styles.active : ''}`}
              onClick={() => handleSectionClick("role")}
            >
              <span>როლების მართვა</span>
            </div>

            {/* System settings section button */}
            <div
              className={`${styles.incontainer} ${activeSection === 'system' ? styles.active : ''}`}
              onClick={() => handleSectionClick("system")}
            >
              <span>სისტემის პარამეტრები</span>
            </div>

            {/* Reporting & Statistics section button */}
            <div
              className={`${styles.incontainer} ${activeSection === 'statistic' ? styles.active : ''}`}
              onClick={() => handleSectionClick("statistic")}
            >
              <span>ანგარიშგება & სტატისტიკა</span>
            </div>

            {/* Orders management section button */}
            <div
              className={`${styles.incontainer} ${activeSection === 'book' ? styles.active : ''}`}
              onClick={() => handleSectionClick("book")}
            >
              <span>შეკვეთების მართვა</span>
            </div>

            {/* Ingredients management section button */}
            <div
              className={`${styles.incontainer} ${activeSection === 'ingredient' ? styles.active : ''}`}
              onClick={() => handleSectionClick("ingredient")}
            >
              <span>ინგრედიენტების მართვა</span>
            </div>
          </div>
        </section>

        {/* Content based on active section */}
        <section className={styles.content}>
          {activeSection === 'main' && (
            <div >
            
              <Mainsection/>
            </div>
          )}
          {activeSection === 'role' && (
            <div className={styles.roleContent}>
            
              <ManageRole/>
            </div>
          )}
          {activeSection === 'system' && (
            <div className={styles.systemContent}>
           
              <Systemparameter/>
            </div>
          )}
          {activeSection === 'statistic' && (
            <div className={styles.statisticContent}>
              <Accounting/>
            </div>
          )}
          {activeSection === 'book' && (
            <div className={styles.bookContent}>
        
               <ManageOrder clicked={clicked} setClicked={setClicked} showChat={showChat} closeChat={closeChat} closeWindow={closeWindow}/>
            </div>
          )}
          {activeSection === 'ingredient' && (
            <div className={styles.ingredientContent}>
              
             <Inventar/>
            </div>
          )}
        </section>
      </section>
    </div>
  );
}
