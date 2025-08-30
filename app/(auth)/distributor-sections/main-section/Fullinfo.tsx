import React from 'react'
import styles from "../../styles/Mainsection.module.css"
import {Content} from "../main-section/conctent"
type  Props={
   obj:Content[];
  cancelHandler: () => void; 
  updateItem: () => Promise<void>
  setSelectedIndex:React.Dispatch<React.SetStateAction<number | null>>
}

export default function Fullinfo({obj, cancelHandler, updateItem, setSelectedIndex}:Props) {
  return (
     <section className={styles.fullInfo}>
          <div className={styles.div}>
            <h2>შეკვეთის ინფორმაცია</h2>
            <h3>მისამართი</h3>
            <span>თბილისი, ჭავჭავაძის 15</span>
            <h3>ტელეფონი</h3>
            <span>555 43 43 43</span>
            <h3>სტატუსის განახლება</h3>

            {obj.map((item, index) => (
              <div className={styles[item.color]} onClick={() => setSelectedIndex(index)} key={index} style={{ marginBottom: '10px' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <circle
                    cx="9"
                    cy="9"
                    r="9"
                    fill={item.color === 'green' ? '#04FF80' : item.color === 'yellow' ? '#FFEE58' : '#F00'}
                  />
                </svg>
                <span className={styles[`${item.color}1`]}>{item.status}</span>
              </div>
            ))}

            <div className={styles.buttons}>
              <button onClick={ updateItem}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M5.47196 11.3808L14.241 2.32071C14.448 2.1069 14.6894 2 14.9653 2C15.2412 2 15.4827 2.1069 15.6896 2.32071C15.8965 2.53452 16 2.7886 16 3.08294C16 3.37728 15.8965 3.631 15.6896 3.8441L6.19624 13.6793C5.9893 13.8931 5.74788 14 5.47196 14C5.19604 14 4.95461 13.8931 4.74767 13.6793L0.29847 9.08241C0.091531 8.8686 -0.00780003 8.61488 0.000477552 8.32125C0.00875513 8.02762 0.116708 7.77354 0.324337 7.55902C0.531967 7.3445 0.77788 7.23759 1.06208 7.23831C1.34627 7.23902 1.59184 7.34592 1.79878 7.55902L5.47196 11.3808Z"
                    fill="white"
                    fillOpacity="0.9"
                  />
                </svg>
                დამატება
              </button>
              <button onClick={cancelHandler}>
                <svg xmlns="http://www.w3.org/2000/svg" width="17" height="18" viewBox="0 0 17 18" fill="none">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M0.707078 1.29292C1.0976 0.902398 1.73077 0.902398 2.12129 1.29292L16.1213 15.2929C16.5118 15.6834 16.5118 16.3166 16.1213 16.7071C15.7308 17.0977 15.0976 17.0977 14.7071 16.7071L0.707078 2.70714C0.316553 2.31661 0.316554 1.68345 0.707078 1.29292Z"
                    fill="white"
                    fillOpacity="0.8"
                  />
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M16.1213 1.29292C15.7308 0.902398 15.0976 0.902398 14.7071 1.29292L0.707078 15.2929C0.316554 15.6834 0.316553 16.3166 0.707078 16.7071C1.0976 17.0977 1.73077 17.0977 2.12129 16.7071L16.1213 2.70714C16.5118 2.31661 16.5118 1.68345 16.1213 1.29292Z"
                    fill="white"
                    fillOpacity="0.8"
                  />
                </svg>
                გაუქმება
              </button>
            </div>
          </div>
        </section>
  )
}
