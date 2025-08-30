import React, { useEffect, useState, useRef } from 'react';
import styles from "../../styles/delivery.module.css";
import CardDetails from './cardDetails';
import { delivery } from "./Delivery";

export default function Delivery() {
  const [show, setShow] = useState<boolean>(false);
  const [, setIndex] = useState<number>();
  const [data1, setData1] = useState<delivery[] | undefined>();
  const [data, setDeliveryData] = useState<delivery[] | undefined>();

  const detailsBoxRef = useRef<HTMLDivElement | null>(null); // Create a ref for the details box

  // Function to toggle details visibility
  function seeDetails(index: number) {
    setShow(!show);
    setIndex(index);
    if (data !== undefined) {
      setData1([data[index]]);  // Only send the selected item as an array
    }
  }

  // Fetching data from the API
  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch("/api/delivery"); // Replace with your actual endpoint
        if (!response.ok) {
          throw new Error("Failed to fetch delivery data");
        }
        const result = await response.json();
        setDeliveryData(result.data); // Set the delivery data
      } catch (error) {
        console.error("Error:", error);
      }
    }

    fetchData(); // Call the function when the component is mounted
  }, []);

  // Close details if clicking outside the details box
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (detailsBoxRef.current && !detailsBoxRef.current.contains(event.target as Node)) {
        setShow(false);
      }
    };

    if (show) {
      document.addEventListener("click", handleClickOutside);
    } else {
      document.removeEventListener("click", handleClickOutside);
    }

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [show]);

  return (
    <section className={styles.secparent}>
      <div className={styles.card}>
        <div className={styles.headPar}>
          <h2 className={styles.headchart}>მიწოდების დავალებები</h2>
          <div className={styles.details}>
            <span>შეკვეთის №</span>
            <span>პროდუქტი</span>
            <span>მისამართი</span>
            <span>სტატუსი</span>
            <span>დეტალები</span>
          </div>
        </div>

        {data?.map((item, index) => (
          <div key={item.orderNumber} className={styles.info}>
            <span className={styles.orderNumber}>{item.orderNumber}</span>
            <span className={styles.product}>{item.product}</span>
            <span className={styles.address}>{item.address}</span>
            <span className={`${styles[item.color]}`}>
              <svg className={styles.svg} xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="9" cy="9" r="9" fill={item.color === "green" ? "#04FF80" : item.color === "yellow" ? "#FFF70F" : "#F00"} />
              </svg>
              {item.text}
            </span>
            <div className={styles.detailBox}>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M11.2107 12.4043C10.0685 13.2457 8.65056 13.6245 7.24093 13.4647C5.8313 13.3049 4.5341 12.6184 3.6092 11.5427C2.6843 10.467 2.20002 9.08159 2.25337 7.66394C2.30673 6.24629 2.89378 4.90115 3.89692 3.89802C4.90006 2.89488 6.24519 2.30783 7.66284 2.25447C9.08049 2.20112 10.4659 2.6854 11.5416 3.6103C12.6173 4.5352 13.3038 5.8324 13.4636 7.24203C13.6234 8.65165 13.2446 10.0696 12.4032 11.2118L15.5025 14.31C15.5854 14.3873 15.6519 14.4804 15.6981 14.5839C15.7442 14.6874 15.769 14.7991 15.771 14.9124C15.773 15.0257 15.7521 15.1383 15.7097 15.2433C15.6673 15.3484 15.6041 15.4438 15.524 15.5239C15.4438 15.6041 15.3484 15.6672 15.2433 15.7097C15.1383 15.7521 15.0258 15.7729 14.9125 15.7709C14.7992 15.7689 14.6874 15.7441 14.5839 15.698C14.4804 15.6519 14.3873 15.5854 14.3101 15.5025L11.2107 12.4043ZM11.8125 7.87502C11.8125 8.91931 11.3977 9.92083 10.6593 10.6593C9.92086 11.3977 8.91934 11.8125 7.87505 11.8125C6.83076 11.8125 5.82924 11.3977 5.09082 10.6593C4.35239 9.92083 3.93755 8.91931 3.93755 7.87502C3.93755 6.83073 4.35239 5.82921 5.09082 5.09079C5.82924 4.35237 6.83076 3.93752 7.87505 3.93752C8.91934 3.93752 9.92086 4.35237 10.6593 5.09079C11.3977 5.82921 11.8125 6.83073 11.8125 7.87502Z"
                  fill="white"
                />
              </svg>
              <span onClick={() => seeDetails(index)}>{item.action}</span>
            </div>
          </div>
        ))}

        {show && (
          <div ref={detailsBoxRef}> {/* Wrap the CardDetails in the ref */}
            <CardDetails data1={data1} />
          </div>
        )}
      </div>
    </section>
  );
}
