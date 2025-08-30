"use client"
import React, { useState } from 'react'
import styles from "../styles/gayidvebi.module.css"
import Link from "next/link";
import ManageOrder from '../administrator-section/manageOrder';


export default function Page () {
  const [clicked, setClicked]=useState<boolean>(false)
  const[showChat, setshowChat]=useState<boolean>(false)
  const[closeWindow, setCloseWindow]=useState<boolean>(false)
  function clickAdd(){
    setClicked(!clicked)
  }
  function isChat(){
    setshowChat(!showChat)
     setCloseWindow(false)
 
   
  }
   const closeChat = () => {
     setshowChat(false);  // ეს დახურავს ჩატს
     setCloseWindow(true);  // ეს ფლაგი გადაწყვეტს, რომ ფანჯარა დახურულია
     
};
  return (
    <>
      <section className={styles.main}>
        <div className={styles.body}>
          <header className={styles.color}>
            <div className={styles.adminTitle}>გაყიდვების გუნდი</div>
            <div>
              <Link className={styles.ukan} href="/">
                გამოსვლა
              </Link>
            </div>
          </header>

          <div className={styles.parentdafa}>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="15" viewBox="0 0 14 15" fill="none">
              <path
                d="M1 5.22233L7 0.555664L13 5.22233V12.5557C13 12.9093 12.8595 13.2484 12.6095 13.4985C12.3594 13.7485 12.0203 13.889 11.6667 13.889H2.33333C1.97971 13.889 1.64057 13.7485 1.39052 13.4985C1.14048 13.2484 1 12.9093 1 12.5557V5.22233Z"
                stroke="#04A4C5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M5.00012 13.8893V7.2226H9.00012V13.8893"
                stroke="#04A4C5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className={styles.dafa}>დაფა</span>
          </div>

          <section className={styles.parentContainer}>
             <div className={styles.childContainer}>
              <div className={styles.bookServe}>
                <span>შეკვეთების მართვა</span>
              </div>
               
            </div>

            
            <div className={styles.container}>
              <div className={styles.manageOrder}>
               <ManageOrder clicked={clicked} setClicked={setClicked} showChat={showChat} closeChat={closeChat} closeWindow={closeWindow}/>
              </div>
               <div className={styles.btns}>
            <button className={styles.btn} onClick={clickAdd} >
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15" fill="none">
            <path fillRule="evenodd" clipRule="evenodd" d="M3.25578 0.233845C6.07662 -0.0779484 8.92333 -0.0779484 11.7442 0.233845C13.306 0.408604 14.566 1.63647 14.7493 3.20111C15.0836 6.05732 15.0836 8.94268 14.7493 11.7989C14.566 13.3635 13.306 14.5914 11.7442 14.7662C8.92333 15.0779 6.07662 15.0779 3.25578 14.7662C1.69395 14.5914 0.43391 13.3635 0.250648 11.7989C-0.0835494 8.94298 -0.0835494 6.05793 0.250648 3.20202C0.343344 2.44188 0.690458 1.73527 1.23573 1.1967C1.78101 0.658131 2.49249 0.319171 3.25486 0.234755M7.49997 2.95535C7.68133 2.95535 7.85526 3.02728 7.9835 3.1553C8.11174 3.28332 8.18379 3.45696 8.18379 3.63801V6.81735H11.3685C11.5499 6.81735 11.7238 6.88927 11.8521 7.01729C11.9803 7.14531 12.0523 7.31895 12.0523 7.5C12.0523 7.68105 11.9803 7.85469 11.8521 7.98271C11.7238 8.11073 11.5499 8.18265 11.3685 8.18265H8.18379V11.362C8.18379 11.543 8.11174 11.7167 7.9835 11.8447C7.85526 11.9727 7.68133 12.0446 7.49997 12.0446C7.31862 12.0446 7.14469 11.9727 7.01645 11.8447C6.88821 11.7167 6.81616 11.543 6.81616 11.362V8.18265H3.63142C3.45006 8.18265 3.27613 8.11073 3.14789 7.98271C3.01965 7.85469 2.94761 7.68105 2.94761 7.5C2.94761 7.31895 3.01965 7.14531 3.14789 7.01729C3.27613 6.88927 3.45006 6.81735 3.63142 6.81735H6.81616V3.63801C6.81616 3.45696 6.88821 3.28332 7.01645 3.1553C7.14469 3.02728 7.31862 2.95535 7.49997 2.95535Z" fill="white"/>
             </svg>
            დამატება
            </button>
             <button onClick={isChat} className={styles.btn1}>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
             <path fillRule="evenodd" clipRule="evenodd" d="M9 2.25C7.20979 2.25 5.4929 2.96116 4.22703 4.22703C2.96116 5.4929 2.25 7.20979 2.25 9C2.25 10.7902 2.96116 12.5071 4.22703 13.773C5.4929 15.0388 7.20979 15.75 9 15.75H12.375C13.4235 15.75 13.9478 15.75 14.361 15.579C14.6341 15.4659 14.8822 15.3002 15.0912 15.0912C15.3002 14.8822 15.4659 14.6341 15.579 14.361C15.75 13.9478 15.75 13.4235 15.75 12.375V9C15.75 7.20979 15.0388 5.4929 13.773 4.22703C12.5071 2.96116 10.7902 2.25 9 2.25ZM6 8.25C6 8.05109 6.07902 7.86032 6.21967 7.71967C6.36032 7.57902 6.55109 7.5 6.75 7.5H11.25C11.4489 7.5 11.6397 7.57902 11.7803 7.71967C11.921 7.86032 12 8.05109 12 8.25C12 8.44891 11.921 8.63968 11.7803 8.78033C11.6397 8.92098 11.4489 9 11.25 9H6.75C6.55109 9 6.36032 8.92098 6.21967 8.78033C6.07902 8.63968 6 8.44891 6 8.25ZM8.25 11.25C8.25 11.0511 8.32902 10.8603 8.46967 10.7197C8.61032 10.579 8.80109 10.5 9 10.5H11.25C11.4489 10.5 11.6397 10.579 11.7803 10.7197C11.921 10.8603 12 11.0511 12 11.25C12 11.4489 11.921 11.6397 11.7803 11.7803C11.6397 11.921 11.4489 12 11.25 12H9C8.80109 12 8.61032 11.921 8.46967 11.7803C8.32902 11.6397 8.25 11.4489 8.25 11.25Z" fill="white"/>
            </svg> 
               ჩათი
            </button>
            </div>
               </div> 
          
          </section>
         
        </div>

      </section>
    </>
  )
}
