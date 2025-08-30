'use client';

import React, { useState } from 'react';
import styles from "../../styles/Manage.module.css";
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Page() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  // ავტორიზაციის ლოგიკა
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // API-ის მოთხოვნა ავტორიზაციისთვის
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
     
    });

    const data = await response.json();
    console.log(data)
    
    
    if (response.ok) {
      // წარმატებული ავტორიზაცია
     
      router.push('/admin'); // გადამისამართება სარედაქტირო პანელში
    } else {
      // შეცდომა
      alert(data.message || 'Login failed');
    }
  };

  return (
    <>
      <header className={styles.color}>
        <div>ადმინისტრატორი</div>
        <div><Link className={styles.ukan} href="/">უკან</Link></div>
      </header>
     
      <div className={styles.div}>
        <h1 className={styles.h1}>შესვლა</h1>
        <div className={styles.registry}>
          <span>ან</span>
          <span>დარეგისტრირდი</span>
        </div>
        
        <form onSubmit={handleLogin}>
          <div className={styles.flex}>
            <label className={styles.label} htmlFor="email">ელ-ფოსტა/ტელეფონის ნომერი</label>
            <input
              className={styles.input}
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className={styles.flex}>
            <label className={styles.label} htmlFor="password">პაროლი</label>
            <input
              className={styles.input}
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          
          <button className={styles.button} type="submit">შესვლა</button>
        </form>
      </div>
    </>
  );
}