"use client"
import Link from 'next/link';
import React from 'react'
import styles from "../styles/Role.module.css"

export default function Role() {
  return (
    <section className={ `${styles.role}w-[352px] h-[225px]`}>
      <div className="rounded-[12px] bg-[#001519] h-full flex flex-col justify-center items-center gap-3">
        <h1 className="text-white">თქვენი როლი?</h1>
        <ul className={`${styles.roles} w-[286px] flex flex-col gap-2.5`}>
          <li  className="rounded-md border border-[#04AED2] px-3 py-2 text-white cursor-pointer hover:bg-[#044b5a] hover:text-[#C0F7FC] transition">
            <Link href="/manager" >
              მენეჯერი
            </Link>
          </li>
          <li  className="rounded-md border border-[#04AED2] px-3 py-2 text-white cursor-pointer hover:bg-[#044b5a] hover:text-[#C0F7FC] transition">
            <Link href="/administrator/registracia">
              ადმინისტრატორი
            </Link>
          </li>
          <li className="rounded-md border border-[#04AED2] px-3 py-2 text-white cursor-pointer hover:bg-[#044b5a] hover:text-[#C0F7FC] transition">
            <Link href="/distributor">
              დისტრიბუტორი
            </Link>
          </li>
          <li className="rounded-md border border-[#04AED2] px-3 py-2 text-white cursor-pointer hover:bg-[#044b5a] hover:text-[#C0F7FC] transition">
            <Link href="/gayidvebi">
              გაყიდვების გუნდი
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
