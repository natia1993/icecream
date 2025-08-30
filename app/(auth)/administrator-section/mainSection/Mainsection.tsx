import React from 'react'
import styles from "../../styles/administrator.module.css"
import MyChart from '../../ChartComponent'



export default function Mainsection() {
  return (
 <section className={styles.secparent}>
  <div className={styles.card}>
    <div className={styles.headPar}>
      <h2 className={styles.headchart}>მთავარი პანელი</h2>
    </div>

    <div className={styles.mainSection}>
      {/* მარცხენა მხარე - ინფო ბოქსები */}
      <div className={styles.headbox}>
        <div className={styles.infoBox}>
          <div className={styles.infoBox1}>
            <h3 className={styles.headchart3}>საერთო გაყიდვები</h3>
              <hr className={styles.hr} />
            <p className={styles.headchart1}>₾12,500 - მიმდინარე თვე</p>
            <span className={styles.headchart2}>*+8% წინა თვესთან შედარებით</span>
          </div>
        </div>

        <div className={styles.infoBox}>
          <div className={styles.infoBox1}>
            <h3 className={styles.headchart3}>წარმოებული</h3>
             <hr className={styles.hr} />
            <p className={styles.headchart1}>15,000 ნაყინი</p>
          
            <span className={styles.headchart2}>2% დაგვიანება</span>
          </div>
        </div>

        <div className={styles.infoBox}>
          <div className={styles.infoBox1}>
            <h3 className={styles.headchart3}>მიწოდებული შეკვეთები</h3>
             <hr className={styles.hr} />
            <p className={styles.headchart1}>132 - მიმდინარე თვე</p>
            <span className={styles.headchart2}>118 - წინა თვე</span>
          </div>
        </div>
      </div>

      {/* მარჯვენა მხარე - დიაგრამა */}
      <div className={styles.mychart}>
        <h1 className={styles.h1}>ინგრედიენტების ჩარტი</h1>
        <div className={styles.mychart}>
          <MyChart/>
        </div>
        
      </div>
    </div>
  </div>
</section>



  )
}
