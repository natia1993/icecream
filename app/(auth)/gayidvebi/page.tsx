'use client';  
import React, { useState } from 'react';
import { useRouter } from 'next/navigation'; 
import styles from "../styles/Manage.module.css";
import Link from 'next/link';

export default function Page() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter(); 

  // დისტრიბუტორის ელ. ფოსტა და პაროლი (ეს შეიძლება იყოს array-ზე სხვადასხვა მომხმარებლების მონაცემები)
  const users = [
    { email: "giorgi@yahoo.com", password: "giorgi123" },
    { email: "nino@yahoo.com", password: "nino123" },
  ];

  // ფორმის გადაგზავნის ლოგიკა
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault(); // თავიდან აცილება დეფოლტური ფორმის გადაგზავნის
    
    // შემოწმება, თუ ელ-ფოსტა და პაროლი სწორი გახლავთ
    const user = users.find(user => user.email === email && user.password === password);

    if (user) {
      // მონაცემები სწორია - გადავიყვანოთ დისტრიბუტორის პანელზე
      router.push('/gayidvebiPage');  // Next.js router used to redirect
    } else {
      // თუ მონაცემები არასწორია - ალერტი
      alert('არასწორი ელ-ფოსტა ან პაროლი');
    }
  };

  return (
    <>
    <section className={styles.mainBox}>
      <header className={styles.color}>
        <div>გაყიდვების გუნდი</div>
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
              onChange={(e) => setPassword(e.target.value)} 
            />
          </div>

          <button className={styles.button} type="submit">შესვლა</button>
        </form>
      </div>
      </section>
    </>
  );
}
