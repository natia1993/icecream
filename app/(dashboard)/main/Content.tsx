import React from 'react'
import Image from 'next/image';
import styles from "../styles/Content.module.css"

export default function Content() {
  return (
    <div className=
    {` ${styles.div} flex justify-center  `} 
    >
       <div className={`${styles['parent-box']} flex gap-[59px] justify-center items-center bg-[#001519] `}>
       <div className={` ${styles.icecream} w-[440px] h-[523px] flex-shrink-0 bg-[#003A46] relative `}>
                                                       
           <h3 className={styles.product}>ჩვენი პროდუქცია</h3>
             <Image className={styles.escimo}
              src="/escimo.jpg" 
               alt="escimo"
               width={380}
               height={348}
           />
           <p className={styles.content}>
            ნატურალური ინგრედიენტები, მრავალფეროვანი გემოები და გამორჩეული ტექსტურა — ნაყინი, რომელიც სიამოვნებას მოგანიჭებთ.
          </p>
       </div>
       <div className={` ${styles.icecream} w-[440px] h-[523px] flex-shrink-0 bg-[#003A46] relative `} >
          <h3 className={styles.product}>ჩვენი მისია</h3>
          <Image  className={styles.escimo}
            src="/friends.jpg"
            alt="friends"
             width={380}
            height={348}
           />
           <p className={styles.content}>
            ვქმნით ნაყინს, რომელიც აერთიანებს ადამიანებს და ყოველდღიურობას ტკბილ მომენტებად აქცევს.
          </p>
       </div>


    </div>
    </div>
  )
}
