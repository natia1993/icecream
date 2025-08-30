import React, { useState } from 'react';
import styles from "../styles/MessageContainer.module.css";

type User = {
  id: string;
  orderNumber: string;
  product: string;
  customer: string;
  status: string;
  details: string;
  number?: string;
  address?: string;
  time?: string;
  price?: number;
  quantity?: number;
  note?: string;
  color?: string;
  eMail?: string;
};

type Props = {
  index1: number;
  data: User[];
  closeMessage: () => void;
};

export default function MessageContainer({ index1, data, closeMessage }: Props) {
  const [message, setMessage] = useState("");
  const [isSent, setIsSent] = useState(false);

  const handleSendMessage = async () => {
    const userEmail = data[index1]?.eMail;
    if (!userEmail) {
      alert('მომხმარებელს არ აქვს მითითებული ელექტრონული ფოსტა');
      return;
    }

    try {
      const response = await fetch("/api/Contact", { // Update to your actual API endpoint
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: data[index1]?.customer,
          email: userEmail,
          text: message,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        setIsSent(true);
        alert(result.message);
      } else {
        alert(result.error || "Failed to send email");
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error sending message');
    }
  };

  const handleCancelMessage = () => {
    setMessage('');
    setIsSent(false);
    closeMessage();
  };

  return (
    <div className={styles.container}>
      {!isSent ? (
        <>
          <h1>კომუნიკაცია მომხმარებელთან</h1>
          <div>
            <div className={styles.user}>
              <p>მომხმარებელი:</p>
              <span className={styles.span}>{data[index1]?.customer}</span>
            </div>
            <div className={styles.user}>
              <p>ტელეფონი:</p>
              <span className={styles.span}>{data[index1]?.number}</span>
            </div>
            <div className={styles.user}>
              <p>ელ-ფოსტა:</p>
              <span className={styles.span}>{data[index1]?.eMail}</span>
            </div>
            <div className={styles.user}>
              <p>შეტყობინება:</p>
            </div>
          </div>
          <div className={styles.shetyobineba}>
            <input
              className={styles.input}
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>
          <div className={styles.buttons}>
            <button onClick={handleSendMessage}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M5.47196 11.3808L14.241 2.32071C14.448 2.1069 14.6894 2 14.9653 2C15.2412 2 15.4827 2.1069 15.6896 2.32071C15.8965 2.53452 16 2.7886 16 3.08294C16 3.37728 15.8965 3.631 15.6896 3.8441L6.19624 13.6793C5.9893 13.8931 5.74788 14 5.47196 14C5.19604 14 4.95461 13.8931 4.74767 13.6793L0.29847 9.08241C0.091531 8.8686 -0.00780003 8.61488 0.000477552 8.32125C0.00875513 8.02762 0.116708 7.77354 0.324337 7.55902C0.531967 7.3445 0.77788 7.23759 1.06208 7.23831C1.34627 7.23902 1.59184 7.34592 1.79878 7.55902L5.47196 11.3808Z" fill="white" fillOpacity="0.9" />
              </svg>
              გაგზავნა
            </button>
            <button onClick={handleCancelMessage}>
              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="18" viewBox="0 0 17 18" fill="none">
                <path fillRule="evenodd" clipRule="evenodd" d="M0.707078 1.29304C1.0976 0.90252 1.73077 0.90252 2.12129 1.29304L16.1213 15.293C16.5118 15.6836 16.5118 16.3167 16.1213 16.7073C15.7308 17.0978 15.0976 17.0978 14.7071 16.7073L0.707078 2.70726C0.316553 2.31673 0.316554 1.68357 0.707078 1.29304Z" fill="white" fillOpacity="0.8" />
                <path fillRule="evenodd" clipRule="evenodd" d="M16.1213 1.29304C15.7308 0.90252 15.0976 0.90252 14.7071 1.29304L0.707078 15.293C0.316554 15.6836 0.316553 16.3167 0.707078 16.7073C1.0976 17.0978 1.73077 17.0978 2.12129 16.7073L16.1213 2.70726C16.5118 2.31673 16.5118 1.68357 16.1213 1.29304Z" fill="white" fillOpacity="0.8" />
              </svg>
              გაუქმება
            </button>
          </div>
        </>
      ) : (
        <>
        <div className={styles.sent}>შეტყობინება წარმატებით გაიგზავნა!
       <button className={styles.btnSent} onClick={handleCancelMessage}>
              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="18" viewBox="0 0 17 18" fill="none">
                <path fillRule="evenodd" clipRule="evenodd" d="M0.707078 1.29304C1.0976 0.90252 1.73077 0.90252 2.12129 1.29304L16.1213 15.293C16.5118 15.6836 16.5118 16.3167 16.1213 16.7073C15.7308 17.0978 15.0976 17.0978 14.7071 16.7073L0.707078 2.70726C0.316553 2.31673 0.316554 1.68357 0.707078 1.29304Z" fill="white" fillOpacity="0.8" />
                <path fillRule="evenodd" clipRule="evenodd" d="M16.1213 1.29304C15.7308 0.90252 15.0976 0.90252 14.7071 1.29304L0.707078 15.293C0.316554 15.6836 0.316553 16.3167 0.707078 16.7073C1.0976 17.0978 1.73077 17.0978 2.12129 16.7073L16.1213 2.70726C16.5118 2.31673 16.5118 1.68357 16.1213 1.29304Z" fill="white" fillOpacity="0.8" />
              </svg>
              გაუქმება
            </button>
            </div> 
            </>
      )}
    </div>
  );
}
