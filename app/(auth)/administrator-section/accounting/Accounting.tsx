import React from 'react'
import styles from "../../styles/accounting.module.css"
import MyChart from "../../admin/Chart2Component"



export default function Accounting() {
  return (
 <section className={styles.secparent}>
  <div className={styles.card}>
    <div className={styles.headPar}>
      <h2 className={styles.headchart}>ანგარიშება/სტატისტიკა</h2>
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
            <h3 className={styles.headchart3}>საერთო მიწოდებები (თვიური)</h3>
             <hr className={styles.hr} />
            <p className={styles.headchart1}>320 მიწოდება</p>
            <span className={styles.headchart2}>96% დროულად შესრულებული</span>
          </div>
        </div>

        <div className={styles.infoBox}>
          <div className={styles.infoBox1}>
            <h3 className={styles.headchart3}>ინვენტარი</h3>
             <hr className={styles.hr} />
            <p className={styles.headchart1}>5 პროდუქტი კრიტიკულ დონეზე</p>
            <span className={styles.headchart2}>სულ ინვენტარში: 250 ერთეული</span>
          </div>
        </div>
         <div className={styles.infoBox2}>
          <div className={styles.infoBox1}>
            <h3 className={styles.headchart3}>პოპულარული პროდუქტები</h3>
             <hr className={styles.hr} />
            <div >
              <ol  className={styles.popularProduct} start={1}>
                   <li>Mango Tango</li>
                   <li>Cookies & Cream</li>
                   <li>Berry Mix</li>
                   <li>Strawberry Sorbet</li>
              
                  </ol>
              
              </div>
          </div>
        </div>
      </div>

      {/* მარჯვენა მხარე - დიაგრამა */}
      <div className={styles.mychart}>
        <h1 className={styles.h1}>გაყიდვების თვიური დინამიკა</h1>
        <div className={styles.mychart}>
          <MyChart/>
        </div>
        
      </div>
    </div>
  </div>
</section>



  )
}
