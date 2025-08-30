'use client';
import React, { useState, useEffect } from 'react';
import styles from "../../styles/Production.module.css";
import datta from "../../../../production.json";

type ProductionItem = {
  stage: string;
  status: string;
  statusColor: string;
  count: number;
  note: string;
};

export default function ManagerProduction() {
  const [data] = useState<ProductionItem[]>(datta as ProductionItem[]);
  const [selectedItem, setSelectedItem] = useState<ProductionItem | null>(null);

  // Toggle functionality for selectedItem
  function handleClick(item: ProductionItem | null) {
    if (selectedItem === item) {
      setSelectedItem(null);  // Toggle to close if the same item is clicked
    } else {
      setSelectedItem(item);  // Set the selected item
    }
  }

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (selectedItem && !document.querySelector(`.${styles.detailsSection}`)?.contains(event.target as Node)) {
        setSelectedItem(null);  // Close the details section if click is outside
      }
    };

    document.addEventListener("click", handleOutsideClick);

    return () => {
      document.removeEventListener("click", handleOutsideClick);
    };
  }, [selectedItem]);

  return (
    <>
      <section className={styles.secparent}>
        <div className={styles.card}>
          <div className={styles.headPar}>
            <h2 className={styles.headchart}>წარმოების მართვა</h2>
          </div>

          <section className={styles.section}>
            <div className={styles.mainBox}>
              <span>წარმოების ეტაპი</span>
              <span>სტატუსი</span>
              <span>შესრულებულია ერთეული</span>
              <span>შენიშვნა</span>
            </div>

            {data.map((item, index) => (
              <div className={styles.container} key={index}>
                <span className={styles.span}>{item.stage}</span>
                <div className={styles[item.statusColor]}>
                  <span className={styles.span}>{item.status}</span>
                </div>
                <span className={styles.span}>{item.count}</span>
                <button className={styles.detail} onClick={() => handleClick(item)}>
                  დეტალები
                </button>
              </div>
            ))}
          </section>

          <div className={styles.sum}>
            <span className={styles.span}>დღეს ჯამში: 1200  ერთეული წარმოებულია</span>
          </div>
        </div>
      </section>

      {/* Details Section */}
      {selectedItem && (
        <section className={styles.detailsSection}>
          <div>
            <p className={styles.paratext}><strong>დეტალები</strong></p>
          </div>
          <div>
            <p className={styles.paratext}><strong>წარმოების ეტაპი:</strong> </p>
            <span className={styles.span1}>{selectedItem.stage}</span>
          </div>
          <div>
            <p className={styles.paratext}><strong>სტატუსი:</strong> </p>
            <div className={styles.circle}>
            <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 17 17" fill="none">
            <circle cx="8.5" cy="8.5" r="8.5" fill={selectedItem.statusColor === 'green' ? 'rgba(0, 171, 85, 0.3)' : selectedItem.statusColor === 'blue' ? '#14508F' : selectedItem.statusColor === 'yellow' ? '#7E7900' : ''} />
           </svg>


         
            <span className={`${styles[`${selectedItem.statusColor}1`]}`}>
              {selectedItem.status}
            </span>
               </div>
          </div>
          <div>
            <p className={styles.paratext}><strong>შესრულებული ერთეული:</strong></p>
            <span className={styles.span1}>{selectedItem.count}</span>
          </div>
          <div>
            <p className={styles.paratext}><strong>შენიშვნა:</strong> </p>
            <span className={styles.span1}>{selectedItem.note}</span>
          </div>
        </section>
      )}
    </>
  );
}
