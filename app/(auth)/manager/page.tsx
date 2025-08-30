'use client';
import React, { useState } from 'react';
import styles from "../styles/Manage.module.css";
import Link from 'next/link';
import { useRouter } from 'next/navigation'; // router-ში გადასვლა

export default function Page() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  // მენეჯერის ელ. ფოსტა და პაროლი
  const managerEmail = "manager@yahoo.com";
  const managerPassword = "manager123";



  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault(); // თავიდან აცილება დეფოლტური ფორმის გადაგზავნის

    if (email === managerEmail && password === managerPassword) {
      // მენეჯერისთვის რუტი
      router.push('/ManagerPage');
    }else{
      alert("არასწორი მომხმარებელი ან პაროლი")
    }
  };

  return (
    <>
    <section className={styles.body}>
      <header className={styles.color}>
        <div>მენეჯერი</div>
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
      </section>
    </>
  );
}
