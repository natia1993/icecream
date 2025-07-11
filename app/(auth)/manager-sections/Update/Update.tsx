
// import { useEffect, useState } from 'react';
// // import styles from "../../styles/Update.module.css"

// export default function Ganaxleba() {
//   const [selectedItem, setSelectedItem] = useState<boolean>(false);
//   const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
//   const [selectedId, setSelectedId] = useState<string | null>(null); 
//   const [updateData, setUpdateData] = useState<any[]>([]);
//   const [isDataLoaded, setIsDataLoaded] = useState<boolean>(false);  // To track if data has been loaded

//   const obj = [
//     { color: "green", text: "წარმოებაშია" },
//     { color: "yellow", text: "ხარისხის შემოწმება" },
//     { color: "blue", text: "შეფუთვა/დამზადებულია" },
//     { color: "lilac", text: "მზად არის დისტრიბუციისთვის" },
//     { color: "red", text: "პრობლემური სტატუსი" }
//   ];

//   // This effect will now run ONLY when `isDataLoaded` is false
//   useEffect(() => {
//     if (!isDataLoaded) {
//       const fetchIngredients = async () => {
//         try {
//           const response = await fetch("/api/update");
//           if (!response.ok) {
//             throw new Error("Failed to fetch");
//           }
//           const data = await response.json();
//           console.log("Fetched Data:", data);
//           setUpdateData(data.updates);
//           setIsDataLoaded(true); // Mark as loaded
//         } catch (error) {
//           console.error("Error fetching ingredients:", error);
//         }
//       };
//       fetchIngredients();
//     }
//   }, [isDataLoaded]); // Dependency is `isDataLoaded` to avoid re-fetching on reload

//   const handleClick = (id: string, index: number) => {
//     setSelectedId(id);
//     setSelectedIndex(index);
//     setSelectedItem(true); // Enable the update form
//   };

//   const handleSubmit = async () => {
//     if (selectedId === null || selectedIndex === null) return;

//     try {
//       const selectedStatus = obj[selectedIndex];

//       const selectedItem = updateData.find(item => item.id === selectedId);

//       if (!selectedItem) {
//         console.error("Item not found!");
//         return;
//       }

//       const response = await fetch('/api/update', {
//         method: 'PATCH',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//           id: selectedItem.id,
//           status: {
//             color: selectedStatus.color,
//             text: selectedStatus.text
//           },
//         }),
//       });

//       const result = await response.json();
//       console.log('Update successful:', result);
//       setIsDataLoaded(false); // Trigger data reload after update
//     } catch (error) {
//       console.error("Error during status update:", error);
//     }

//     setSelectedItem(false);
//   };

//   const handleCancel = () => {
//     setSelectedItem(false);
//     setSelectedIndex(null);
//     setSelectedId(null);
//   };
//   return (
//    <div>
//       {/* <section className={styles.secparent}>
//         <div className={styles.headPar}>
//           <h1>წარმოების სტატუსების განახლება</h1>
//         </div>

//         <section>
//           <div className={styles.mainBox}>
//             <span>პარტია</span>
//             <span>პროდუქტი</span>
//             <span>სტატუსი</span>
//           </div>
//         </section>

//         <section>
//           {updateData.length > 0 ? (
//             updateData.map((item, index) => (
//               <div className={styles.container} key={index}>
//                 <span className={styles.span}>{item.nakveti}</span>
//                 <div>
//                   <span className={styles.span}>{item.product}</span>
//                 </div>
//                 <div className={styles[item.status?.color]}>
//                   <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
//                     <circle
//                       cx="9"
//                       cy="9"
//                       r="9"
//                       fill={item.status?.color === 'green' ? 'rgba(0, 171, 85, 0.3)' : item.status?.color === 'blue' ? '#14508F' : item.status?.color === 'yellow' ? '#7E7900' : ''}
//                     />
//                   </svg>
//                   <span className={styles.span}>{item.status?.text}</span>
//                 </div>
//                 <div className={styles.flex}>
//                   <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
//                     <path
//                       d="M10.1998 3.27997C13.7298 3.27997 16.6298 5.88997 17.1198 9.27997H19.1998L15.6998 13.28L12.1998 9.27997H14.5198C14.2959 8.30116 13.7469 7.42714 12.9623 6.80056C12.1777 6.17397 11.2039 5.83183 10.1998 5.82997C8.7498 5.82997 7.4698 6.53997 6.6598 7.60997L4.9498 5.65997C5.60453 4.91178 6.41174 4.31231 7.31724 3.90182C8.22275 3.49132 9.2056 3.27929 10.1998 3.27997ZM9.7998 16.72C6.2798 16.72 3.3698 14.11 2.8798 10.72H0.799805L4.2998 6.71997C5.4698 8.04997 6.6298 9.38997 7.7998 10.72H5.4798C5.70369 11.6988 6.25273 12.5728 7.03732 13.1994C7.82191 13.826 8.79572 14.1681 9.7998 14.17C11.2498 14.17 12.5298 13.46 13.3398 12.39L15.0498 14.34C14.3959 15.0892 13.5889 15.6893 12.6832 16.0999C11.7775 16.5105 10.7942 16.7219 9.7998 16.72Z"
//                       fill="white"
//                     />
//                   </svg>
//                   <span onClick={() => handleClick(item.id, index)} className={styles.span}>{item.action}</span>
//                 </div>
//               </div>
//             ))
//           ) : (
//             <p>მონაცემები არ არის ხელმისაწვდომი.</p>
//           )}
//         </section>

//         {selectedItem && (
//           <div className={styles.box}>
//             <h1 className={styles.status}>სტატუსის განახლება</h1>
//             <p className={styles.para}>აირჩიეთ ახალი სტატუსი:</p>
//             {obj.map((item, index) => (
//               <div
//                 key={index}
//                 className={styles[item.color]}
//                 onClick={() => setSelectedIndex(index)}
//               >
//                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
//                    <circle cx="9" cy="9" r="9" fill={item.color === 'green' ? 'rgba(0, 171, 85, 0.3)' : item.color === 'blue' ? '#14508F' : item.color === 'yellow' ? '#7E7900':item.color==='lilac'?'#C76EFA':item.color==='red'?'#F00':''}/>
//                </svg>
//                 <span>{item.text}</span>
//               </div>
//             ))}
//             <div className={styles.buttons}>
//               <button className={styles.update} onClick={handleSubmit}>
//                 <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
//                   <path d="M5.47196 11.3808L14.241 2.32071C14.448 2.1069 14.6894 2 14.9653 2C15.2412 2 15.4827 2.1069 15.6896 2.32071C15.8965 2.53452 16 2.7886 16 3.08294C16 3.37728 15.8965 3.631 15.6896 3.8441L6.19624 13.6793C5.9893 13.8931 5.74788 14 5.47196 14C5.19604 14 4.95461 13.8931 4.74767 13.6793L0.29847 9.08241C0.091531 8.8686 -0.00780003 8.61488 0.000477552 8.32125C0.00875513 8.02762 0.116708 7.77354 0.324337 7.55902C0.531967 7.3445 0.77788 7.23759 1.06208 7.23831C1.34627 7.23902 1.59184 7.34592 1.79878 7.55902L5.47196 11.3808Z" fill="white" fill-opacity="0.9"/>
//                 </svg>
//                 განახლება
//               </button>
//               <button className={styles.cancel} onClick={handleCancel}>
//                 <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 13 13" fill="none">
//                   <path fillRule="evenodd" clipRule="evenodd" d="M0.539093 0.539032C0.836792 0.241333 1.31946 0.241333 1.61716 0.539032L12.2895 11.2113C12.5872 11.509 12.5872 11.9917 12.2895 12.2894C11.9918 12.5871 11.5091 12.5871 11.2114 12.2894L0.539093 1.6171C0.241393 1.3194 0.241393 0.836732 0.539093 0.539032Z" fill="white" fillOpacity="0.8"/>
//                   <path fillRule="evenodd" clipRule="evenodd" d="M12.2895 0.539032C11.9918 0.241333 11.5092 0.241333 11.2115 0.539032L0.539159 11.2113C0.24146 11.509 0.241459 11.9917 0.539159 12.2894C0.836858 12.5871 1.31952 12.5871 1.61722 12.2894L12.2895 1.6171C12.5872 1.3194 12.5872 0.836732 12.2895 0.539032Z" fill="white" fillOpacity="0.8"/>
//                 </svg>
//                 გაუქმება
//               </button>
//             </div>
//           </div>
//         )}
//       </section> */}
//     </div>
//   )
// }




