import React from 'react'
import Image from 'next/image'
import styles from "../styles/Description.module.css"

export default function Description1() {
  return (
    // მთლიანი გვერდი, შუაში დალაგებული
      
    <div className="flex justify-center items-end min-h-screen  ">
      
      {/* მთავარი ყუთი */}
      <div className="flex gap-[65px]   bg-[#0d0d0d] items-center justify-center h-[521px] w-[1120px]  rounded-xl ">
        
        {/* ტექსტის ყუთი */}
        <div className="w-[498px] h-[521px] flex flex-col text-white rounded-xl gap-10 p-6">
          <h1 className="text-[32px] text-[#C6C4D0] w-full h-[75px] text-center">
            <span className={styles.gemo}>სიყვარულით </span>
            შექმნილი ნაყინი — ჩვენი <span className={styles.namdvili}>ისტორია</span>
          </h1>

          <span className="block h-[286px] text-left leading-relaxed">
            ჩვენი ისტორია დაიწყო პატარა საოჯახო სამზარეულოში, სადაც ნამდვილი გემოს ძიებამ პირველი რეცეპტი შექმნა. 
            წლების განმავლობაში ჩვენ ვცდილობდით გაგვეხალისებინა ტკბილი მომენტები ყველასთვის — ბავშვებისთვისაც და დიდებისთვისაც. 
            დღეს უკვე ჩვენი ნაყინი მზადდება საუკეთესო ინგრედიენტებით და ინოვაციური მეთოდებით, თუმცა არ ვკარგავთ მთავარი იდეის: 
            ნატურალურობა, სიახლე და დაუვიწყარი გემო. ჩვენთვის ნაყინი არ არის უბრალოდ დესერტი — ეს არის გამოცდილება, რომელიც გაერთიანებს მეგობრებსა და ოჯახს.
          </span>
        </div>

        {/* სურათის ყუთი */}
        <div className="w-[440px] h-[523px]   ">
     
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
   
  )
}
