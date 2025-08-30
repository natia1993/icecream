import React, { useState, useEffect } from "react";
import styles from "../../styles/Mainsection.module.css";
import Chart3 from "./Chartdistributor";
import Fullinfo from "./Fullinfo";

type Content = {
  color: string;
  status: string;
};


export default function Mainsection() {
  // const [selectedItem, setSelectedItem] = useState<Content | undefined>();
  const [isClose, setIsClose] = useState<boolean>(true); // Determines if Fullinfo is closed or open
  const [isShow, setIsShow] = useState<boolean>(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isDataLoaded, setIsDataLoaded] = useState<boolean>(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  

  const cancelHandler = () => {
    setIsClose(true); // Close Fullinfo when cancel is triggered
    setIsShow(false); // Optionally, hide the details as well
    setSelectedIndex(null);
    setSelectedId(null);
  };

  function showDetails(id: string) {
    setSelectedId(id);
    setIsShow(true); // Set isShow to true to display Fullinfo
    setIsClose(false);
    // Open Fullinfo by setting isClose to false
  }

  type bookdata = {
    id: string;
    name: string;
    date: string;
    status: string;
    details: string;
    color: string;
  };

  const obj: Content[] = [
    { color: "green", status: "მიწოდებული" },
    { color: "yellow", status: "გზაში" },
    { color: "red", status: "პროცესში" },
  ];
  const [data, setData] = useState<bookdata[]>([]);
 

  useEffect(() => {
    if (!isDataLoaded) {
      async function fetchUsers() {
        try {
          const response = await fetch("/api/bookhistory"); // Replace with your actual endpoint
          if (!response.ok) {
            throw new Error("Failed to fetch users");
          }
          const result = await response.json();
          setIsDataLoaded(true);
          setData(result.users); // Assuming the API response has a "users" key
        } catch (error) {
          console.error("Error:", error);
        }
      }

      fetchUsers(); // Call the function when the component is mounted
    }
  }, [isDataLoaded]); // Empty dependency array means this runs once after the initial render

  const updateItem = async () => {
    if (selectedId === null || selectedIndex === null) return;

    try {
      const selectedStatus = obj[selectedIndex];

      const selectedItem = data.find((item) => item.id === selectedId);

      if (!selectedItem) {
        console.error("Item not found!");
        return;
      }

      try {
        const response = await fetch(`/api/bookhistory`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            id: selectedItem.id,
            color: selectedStatus?.color, // Assuming you want to update these properties
            status: selectedStatus?.status,
          }),
        });
       

        if (!response.ok) {
          throw new Error("Failed to update item");
        }
        
        console.log(selectedStatus)

        // Fetch updated data
        const result = await response.json();
        setIsDataLoaded(false);
        console.log(result);
      } catch (error) {
        console.error("Error:", error);
       
      }
    } catch (error) {
      console.error("Error:", error);
    }
     setIsClose(true); // Close Fullinfo when cancel is triggered
    setIsShow(false);
  };

  return (
    <section className={styles.secparent}>
      <div className={styles.card}>
        <div className={styles.headPar}>
          <h2 className={styles.headchart}>შეკვეთების ისტორია</h2>
        </div>

        {/* Table Header */}
        <div className={styles.details}>
          <span>შეკვეთის №</span>
          <span>პროდუქტი</span>
          <span>მიწოდების თარიღი</span>
          <span>სტატუსი</span>
          <span>დეტალები</span>
        </div>

        {/* Rendering the fetched data */}
        {data.map((item) => (
          <div className={styles.info} key={item.id}>
            <span className={styles.id}>{item.id}</span>
            <span className={styles.name}>{item.name}</span>
            <span className={styles.date}>{item.date}</span>

            <span className={`${styles[item.color]}`}>
              <svg className={styles.svg} xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="9" cy="9" r="9" fill={item.color === "green" ? "#04FF80":item.color === "yellow"?"#FFF70F" :"#F00"} />
              </svg>
              {item.status}
            </span>

            <div className={styles.detailBox} onClick={() => showDetails(item.id)}>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M11.2107 12.4043C10.0685 13.2457 8.65056 13.6245 7.24093 13.4647C5.8313 13.3049 4.5341 12.6184 3.6092 11.5427C2.6843 10.467 2.20002 9.08159 2.25337 7.66394C2.30673 6.24629 2.89378 4.90115 3.89692 3.89802C4.90006 2.89488 6.24519 2.30783 7.66284 2.25447C9.08049 2.20112 10.4659 2.6854 11.5416 3.6103C12.6173 4.5352 13.3038 5.8324 13.4636 7.24203C13.6234 8.65165 13.2446 10.0696 12.4032 11.2118L15.5025 14.31C15.5854 14.3873 15.6519 14.4804 15.6981 14.5839C15.7442 14.6874 15.769 14.7991 15.771 14.9124C15.773 15.0257 15.7521 15.1383 15.7097 15.2433C15.6673 15.3484 15.6041 15.4438 15.524 15.5239C15.4438 15.6041 15.3484 15.6672 15.2433 15.7097C15.1383 15.7521 15.0258 15.7729 14.9125 15.7709C14.7992 15.7689 14.6874 15.7441 14.5839 15.698C14.4804 15.6519 14.3873 15.5854 14.3101 15.5025L11.2107 12.4043ZM11.8125 7.87502C11.8125 8.91931 11.3977 9.92083 10.6593 10.6593C9.92086 11.3977 8.91934 11.8125 7.87505 11.8125C6.83076 11.8125 5.82924 11.3977 5.09082 10.6593C4.35239 9.92083 3.93755 8.91931 3.93755 7.87502C3.93755 6.83073 4.35239 5.82921 5.09082 5.09079C5.82924 4.35237 6.83076 3.93752 7.87505 3.93752C8.91934 3.93752 9.92086 4.35237 10.6593 5.09079C11.3977 5.82921 11.8125 6.83073 11.8125 7.87502Z"
                  fill="white"
                />
              </svg>
              <span>{item.details}</span>
            </div>
          </div>
        ))}

        <div className={styles.mainSection}>
          <div className={styles.rightBox}>
            <Chart3 />
            <div className={styles.month}>
              <span>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <circle cx="9" cy="9" r="9" fill="#3382B5" />
                </svg>
                მიმდინარე თვე
              </span>

              <span>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <circle cx="9" cy="9" r="9" fill="#85A9BB" />
                </svg>
                წინა თვე
              </span>
              <span className={styles.grow}>+X% ზრდა</span>
            </div>
          </div>
        </div>
      </div>

      {/* Fullinfo Section with dynamic show/hide */}
      {isShow && !isClose && (
        <Fullinfo obj={obj} updateItem={updateItem} cancelHandler={cancelHandler} setSelectedIndex={setSelectedIndex} />
      )}
    </section>
  );
}
