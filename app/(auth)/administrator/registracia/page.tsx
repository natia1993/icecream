'use client';

import React, { useState } from 'react';
import styles from "../../styles/Manage.module.css";
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Page() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // მოთხოვნა რეგისტრაციისთვის
    const response = await fetch('/api/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),  // მხოლოდ email და password გადაცემა
    });

    const data = await response.json();
    
    if (response.ok) {
      alert("რეგისტრაცია წარმატებით დასრულდა");
      router.push('/administrator/avtorizacia');  // რეგისტრაციის შემდეგ ავტორიზაციის გვერდზე გადასვლა
    } else {
      alert(data.message || 'რეგისტრაცია ვერ შესრულდა');
    }
  };

  return (
    <>
      <header className={styles.color}>
        <div>ადმინისტრატორი</div>
        <div><Link className={styles.ukan} href="/">უკან</Link></div>
      </header>
     
      <div className={styles.div}>
        <h1 className={styles.h1}>რეგისტრაცია</h1>
        
        <div className={styles.registry}>
          <span>ან</span>
          <span>გაიარეთ ავტორიზაცია</span>
        </div>
        
        <form onSubmit={handleRegister}>
          {/* Email */}
          <div className={styles.flex}>
            <label className={styles.label} htmlFor="email">ელ-ფოსტა/ტელეფონის ნომერი</label>
            <input
              className={styles.input}
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}  // Email-ის ცვლილება
            />
          </div>

          {/* Password */}
          <div className={styles.flex}>
            <label className={styles.label} htmlFor="password">პაროლი</label>
            <input
              className={styles.input}
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}  // Password-ის ცვლილება
            />
          </div>
          
          <button className={styles.button} type="submit">რეგისტრაცია</button>
        </form>
      </div>
    </>
  );
}
