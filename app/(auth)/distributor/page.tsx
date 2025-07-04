'use client';
import React, { useState } from 'react';
import styles from "../styles/Manage.module.css";
import Link from 'next/link';
import { useRouter } from 'next/navigation'; // router-ში გადასვლა

export default function Page() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter(); 

  // დისტრიბუტორის ელ. ფოსტა და პაროლი
  const distributorEmail = "distributor@yahoo.com";
  const distributorPassword = "distributor123";

  
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault(); // თავიდან აცილება დეფოლტური ფორმის გადაგზავნის
    

    if (email === distributorEmail && password === distributorPassword) {
     
      router.push('/distributor-dashboard');  // Next.js router used to redirect
    } else {
     
      alert('არასწორი ელ-ფოსტა ან პაროლი');
    }
  };

  return (
    <>
      <header className={styles.color}>
        <div>დისტრიბუტორი</div>
        <div><Link className={styles.ukan} href="/">უკან</Link></div>
      </header>

      <div className={styles.div}>
        <h1 className={styles.h1}>შესვლა</h1>
        <form onSubmit={handleLogin}>
          <div className={styles.flex}>
            <label className={styles.label} htmlFor="email">ელ-ფოსტა/ტელეფონის ნომერი</label>
            <input
              className={styles.input}
              type="text"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)} // Email-ის ცვლილების დაჭერა
            />
          </div>

          <div className={styles.flex}>
            <label className={styles.label} htmlFor="password">პაროლი</label>
            <input
              className={styles.input}
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)} // Password-ის ცვლილების დაჭერა
            />
          </div>

          <button className={styles.button} type="submit">შესვლა</button>
        </form>
      </div>
    </>
  );
}
