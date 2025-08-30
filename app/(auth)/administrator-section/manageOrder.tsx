import React, { useState, useEffect } from 'react';
import styles from "../styles/ManageOrder.module.css";
import SeeDetail from './SeeDetail';
import SeaDeatailadd from "./SeaDeatailadd"
import MessageContainer from './MessageContainer';
import ChatComponent from './chatComponent';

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
  color?: string; // Added color property to User type
  eMail?: string;
};

type detail = {
  clicked: boolean;
  setClicked: (value: React.SetStateAction<boolean>) => void;
  showChat: boolean;
   closeChat: () => void; 
   closeWindow:boolean;
}

export default function ManageOrder({ clicked, setClicked, showChat,closeChat,closeWindow}: detail) {
  const [data, setData] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [index, setIndex] = useState<number>();
  const [index1, setIndex1] = useState<number>();
  const [show, setShow] = useState<boolean>(false);
  const [showMessage, setShowMessage] = useState<boolean>(false);
  const [isDetailVisible, setIsDetailVisible] = useState<boolean>(false);  // State to control height auto

  const colorMap: { [key: string]: string } = {
    green: styles.green,
    blue: styles.blue,
    yellow: styles.yellow,
    violet: styles.violet,
  };

  const colorCodes: { [key: string]: string } = {
    green: '#04FF80',
    blue: '#71AFF0',
    yellow: '#FFF70F',
    purple: '#C76EFA',
    violet: '#8A2BE2',
  };

  function detailInfo(index: number) {
    setIndex(index);
    setShow(!show); // Toggle show state
    setIsDetailVisible(!isDetailVisible);  // Toggle height on detail visibility
  }
  const closeMessageContainer = () => {
  setShowMessage(false);
};

  function messageContainer(index: number) {
    setShowMessage(!showMessage);
    setIndex1(index);
  }

  async function getSupportedBrowsers() {
    try {
      const response = await fetch('/api/comunication-users');
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const result = await response.json();
      setData(result.users);
    } catch (error: unknown) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError('Something went wrong');
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getSupportedBrowsers();
  }, []);

  return (
    <section className={styles.parentContainer}>
      <div className={styles.container} style={{ height: isDetailVisible ? '356px' : 'auto' }}> {/* Dynamic height */}
        <h1 className={styles.h1}>შეკვეთების მართვა/კომუნიკაცია მომხმარებელთან</h1>

        {loading && <p>მონაცემები იტვირთება...</p>}
        {error && <p>შეცდომა: {error}</p>}

        <div className={styles.box}>
          <span className={styles.span}>შეკვეთის №</span>
          <span className={styles.span}>პროდუქტი</span>
          <span className={styles.span}>მომხმარებელი</span>
          <span className={styles.span}>სტატუსი</span>
          <span className={styles.span}>დეტალები</span>
        </div>

        {!loading && !error && data.length > 0 ? (
          <div>
            {data.map((user, index) => (
              <div key={user.id} className={styles.row}>
                <span className={styles.span}>{user.orderNumber}</span>
                <span className={styles.span}>{user.product}</span>
                <span className={styles.span}>
                  {user.customer}
                  <svg className={styles.messagespan} onClick={() => messageContainer(index)} xmlns="http://www.w3.org/2000/svg" width="20" height="18" viewBox="0 0 20 18" fill="none">
                    <path fillRule="evenodd" clipRule="evenodd" d="M7.25 0C3.246 0 0 3.246 0 7.25C0 16.25 12 18 12 18V14.5H12.75C16.754 14.5 20 11.254 20 7.25C20 3.246 16.754 0 12.75 0H7.25ZM10 8.75C10.3315 8.75 10.6495 8.6183 10.8839 8.38388C11.1183 8.14946 11.25 7.83152 11.25 7.5C11.25 7.16848 11.1183 6.85054 10.8839 6.61612C10.6495 6.3817 10.3315 6.25 10 6.25C9.66848 6.25 9.35054 6.3817 9.11612 6.61612C8.8817 6.85054 8.75 7.16848 8.75 7.5C8.75 7.83152 8.8817 8.14946 9.11612 8.38388C9.35054 8.6183 9.66848 8.75 10 8.75ZM15.25 7.5C15.25 7.83152 15.1183 8.14946 14.8839 8.38388C14.6495 8.6183 14.3315 8.75 14 8.75C13.6685 8.75 13.3505 8.6183 13.1161 8.38388C12.8817 8.14946 12.75 7.83152 12.75 7.5C12.75 7.16848 12.8817 6.85054 13.1161 6.61612C13.3505 6.3817 13.6685 6.25 14 6.25C14.3315 6.25 14.6495 6.3817 14.8839 6.61612C15.1183 6.85054 15.25 7.16848 15.25 7.5ZM6 8.75C6.33152 8.75 6.64946 8.6183 6.88388 8.38388C7.1183 8.14946 7.25 7.83152 7.25 7.5C7.25 7.16848 7.1183 6.85054 6.88388 6.61612C6.64946 6.3817 6.33152 6.25 6 6.25C5.66848 6.25 5.35054 6.3817 5.11612 6.61612C4.8817 6.85054 4.75 7.16848 4.75 7.5C4.75 7.83152 4.8817 8.14946 5.11612 8.38388C5.35054 8.6183 5.66848 8.75 6 8.75Z" fill="white" />
                  </svg>
                </span>

                <span className={`${styles.span} ${colorMap[user.color || 'green']}`}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <circle cx="9" cy="9" r="9" fill={colorCodes[user.color || 'green']} />
                  </svg>
                  {user.status}
                </span>
                <div className={styles.borderDetail}>
                  <span onClick={() => detailInfo(index)} className={styles.span}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
                      <path fillRule="evenodd" clipRule="evenodd" d="M11.2107 12.4043C10.0685 13.2457 8.65056 13.6245 7.24093 13.4647C5.8313 13.3049 4.5341 12.6184 3.6092 11.5427C2.6843 10.467 2.20002 9.08159 2.25337 7.66394C2.30673 6.24629 2.89378 4.90115 3.89692 3.89802C4.90006 2.89488 6.24519 2.30783 7.66284 2.25447C9.08049 2.20112 10.4659 2.6854 11.5416 3.6103C12.6173 4.5352 13.3038 5.8324 13.4636 7.24203C13.6234 8.65165 13.2446 10.0696 12.4032 11.2118L15.5025 14.31C15.5854 14.3873 15.6519 14.4804 15.6981 14.5839C15.7442 14.6874 15.769 14.7991 15.771 14.9124C15.773 15.0257 15.7521 15.1383 15.7097 15.2433C15.6673 15.3484 15.6041 15.4438 15.524 15.5239C15.4438 15.6041 15.3484 15.6672 15.2433 15.7097C15.1383 15.7521 15.0258 15.7729 14.9125 15.7709C14.7992 15.7689 14.6874 15.7441 14.5839 15.698C14.4804 15.6519 14.3873 15.5854 14.3101 15.5025L11.2107 12.4043ZM11.8125 7.87502C11.8125 8.91931 11.3977 9.92083 10.6593 10.6593C9.92086 11.3977 8.91934 11.8125 7.87505 11.8125C6.83076 11.8125 5.82924 11.3977 5.09082 10.6593C4.35239 9.92083 3.93755 8.91931 3.93755 7.87502C3.93755 6.83073 4.35239 5.82921 5.09082 5.09079C5.82924 4.35237 6.83076 3.93752 7.87505 3.93752C8.91934 3.93752 9.92086 4.35237 10.6593 5.09079C11.3977 5.82921 11.8125 6.83073 11.8125 7.87502Z" fill="white" />
                    </svg>
                    {user.details}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p>არ არის მონაცემები</p>
        )}
        {showMessage && <section className={styles.message}>
          <MessageContainer index1={index1 as number} data={data}  closeMessage={closeMessageContainer } />
        </section>}

        {show && <SeeDetail index={index as number} data={data} setData={setData} setShow={setShow}  />}
        {clicked && <SeaDeatailadd setData={setData} setClicked={setClicked} />}
      </div>
      
      {showChat && !closeWindow && (
         <section className={styles.chated}>
           <ChatComponent closeChat={closeChat} data={data}/>  
          </section>
         )}
    </section>
  );
}
