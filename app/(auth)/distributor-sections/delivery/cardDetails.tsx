import React from 'react';
import { delivery } from "../delivery/Delivery";
import styles from "../../styles/cardDetail.module.css";

type Props = {
  data1: delivery[] | undefined;
}

export default function CardDetails({ data1 }: Props) {
  return (
    <div className={styles.infoContainer}>
      <h2 className={styles.h2}>შეკვეთის ინფორმაცია</h2>
      {data1?.map((item) => (
        <div className={styles.children} key={item.orderNumber}>
          <h3 className={styles.h3}>მისამართი</h3>
          <span className={styles.span}>{item.address}</span>
          <h3 className={styles.h3}>ტელეფონი</h3>
          <span className={styles.span}>{item.phoneNumber}</span>
          <h3 className={styles.h3}>სტატუსი</h3>
          <span className={`${styles[item.color]}`}>
              <svg className={styles.svg} xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="9" cy="9" r="9" fill={item.color === "green" ? "#04FF80" : item.color === "yellow" ? "#FFF70F" : "#F00"} />
              </svg>
              {item.text}
            </span>
          <h3 className={styles.h3}>მიწოდების თარიღი</h3>
          <span className={styles.span}>{item.date}</span>
          <h3 className={styles.h3}>კომენტარი</h3>
          <span className={styles.span}>{item.comment}</span>
        </div>
      ))}
    </div>
  );
}
