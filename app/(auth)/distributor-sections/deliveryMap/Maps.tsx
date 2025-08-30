import React, { useEffect, useState } from "react";
import styles from "../../styles/map.module.css"; // Adjust the path to your styles if you're using CSS modules
import Mapsapi from "./Mapsapi";

export default function Maps() {
  const [index, setIndex] = useState<number | undefined>(undefined); // State to track selected address
  const [data1, setData] = useState<MapData[]>([]); // Map data state

  // Define the type for map data
  type MapData = {
    id: string;
    address: string;
    coordinats: [number, number]; // Tuple for latitude and longitude
  };

  // Function to fetch data from API
  async function GetResponse() {
    try {
      const response = await fetch("/api/delvery-map"); // Corrected the URL path
      const data = await response.json();
      setData(data.delivery); // Assuming your API returns data with the 'delivery' key
      console.log(data.delivery);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  }

  // Function to handle address click (set selected index)
  function handleClick(id: number) {
    setIndex(id);
    console.log(data1[id])
    console.log(id)
    console.log(data1[id].coordinats)
  }

  // UseEffect to fetch data when the component mounts
  useEffect(() => {
    GetResponse();
  }, []); // Empty dependency array ensures this runs once when the component mounts

  return (
    <section className={styles.secparent}>
      <div className={styles.card}>
        <div className={styles.headPar}>
          <h1>რუკა</h1>
          <div className={styles.box}>
            <h3 className={styles.book}>დასარიგებელი შეკვეთები</h3>
            {data1.length === 0 ? (
              <p>Loading...</p>
            ) : (
              data1.map((item, index) => (
                <div key={index} className={styles.address}>
                  <p onClick={() => handleClick(index)}>{item.address}</p>
                </div>
              ))
            )}
          </div>
        </div>
        <div className={styles.map}>
          {/* Conditionally render the map only when the index is valid */}
          {index !== undefined && data1[index] ? (
            <Mapsapi index={index} data1={data1} />
          ) : (
            <p className={styles.chooseAddress} style={{ color: 'red' }}>აირჩიეთ მისამართი!</p>
          )}
        </div>
      </div>
    </section>
  );
}
