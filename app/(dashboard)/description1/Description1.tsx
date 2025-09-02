import React from 'react'
import Image from 'next/image'
import styles from "../styles/Description.module.css"

export default function Description1() {
  return (
    // მთლიანი გვერდი, შუაში დალაგებული
    <section id="history">
    <div className={styles.container}>
      
      {/* მთავარი ყუთი */}
      <div className={styles.mainbox}>
        
        {/* ტექსტის ყუთი */}
        <div className={styles.textbox}>
          <h1 className={`${styles.title} w-full`}>
            <span className={styles.gemo}>სიყვარულით </span>
            შექმნილი ნაყინი — ჩვენი <span className={styles.namdvili}>ისტორია</span>
          </h1>

          <span className={styles.descriptiontext}>
            ჩვენი ისტორია დაიწყო პატარა საოჯახო სამზარეულოში, სადაც ნამდვილი გემოს ძიებამ პირველი რეცეპტი შექმნა. 
            წლების განმავლობაში ჩვენ ვცდილობდით გაგვეხალისებინა ტკბილი მომენტები ყველასთვის — ბავშვებისთვისაც და დიდებისთვისაც. 
            დღეს უკვე ჩვენი ნაყინი მზადდება საუკეთესო ინგრედიენტებით და ინოვაციური მეთოდებით, თუმცა არ ვკარგავთ მთავარი იდეის: 
            ნატურალურობა, სიახლე და დაუვიწყარი გემო. ჩვენთვის ნაყინი არ არის უბრალოდ დესერტი — ეს არის გამოცდილება, რომელიც გაერთიანებს მეგობრებსა და ოჯახს.
          </span>
        </div>

        {/* სურათის ყუთი */}
        <div className={styles.imagebox}>
          <Image
            className={styles.cooker}
            src="/cooker.jpg"
            alt="cooker"
            width={380}
            height={348}
          />
        </div>

      </div>
    </div>
    </section>
  )
}
