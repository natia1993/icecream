"use client";
import React from "react";
import styles from "../styles/Header.module.css";
import Role from "../role/Role";
import { useRole } from "../context/RoleContext";
import Link from "next/link";

export default function Header() {
  const { click, setClick, activeComponent, setActiveComponent } = useRole();

  const handleSecondClick = () => {
    setActiveComponent(activeComponent === "second" ? null : "second");
    setClick((prev) => ({
      ...prev,
      header: !prev.header,
      description: false,
    }));
  };

  // 👉 ფუნქცია რომელიც ახორციელებს scroll-ს კონკრეტულ სექციაზე
  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  // 👉 მენიუს ღილაკების მასივი
  const navLinks = [
    { id: "history", label: "ისტორია" },
    { id: "point", label: "გაყიდვების წერტილები" },
    { id: "contact", label: "კონტაქტი" },
  ];

  const registryLinks = [
    { href: "/manager", label: "მენეჯერისთვის" },
    { href: "/administrator/registracia", label: "ადმინისტრატორისთვის" },
    { href: "/distributor", label: "დისტრიბუტორისთვის" },
    { href: "/gayidvebi", label: "გაყიდვების გუნდისთვის" },
  ];

  return (
    <>
      {/* რეგისტრაციის ბარი */}
      <nav className="w-full bg-[#003A46]">
        <ul className={`${styles.registry} flex gap-4 text-sm text-white p-4`}>
          {registryLinks.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>

      {/* მთავარი ჰედერი */}
      <header
        className={`${styles.header} bg-[#032426] text-white flex items-center justify-around gap-[310px] px-4 md:px-12 h-[67px]`}
      >
        {/* ლოგო */}
        <div className="text-2xl font-bold flex items-center gap-3">
          <Link href="/" className={styles.glase}>
            გლასე
          </Link>
        </div>

        {/* ნავიგაცია */}
        <nav className={`${styles.nav}  hidden md:flex gap-6 items-center text-sm `}>
          <a href="/addtoBasket/products"  className={`hover:text-red-500 `}>
            პროდუქცია
          </a>

          {/* მენიუს ღილაკები სექციებზე გადასასვლელად */}
          {navLinks.map(({ id, label }) => (
            <button key={id} onClick={() => scrollToSection(id)} className={styles.product1}>
              {label}
            </button>
          ))}

          <button
            onClick={handleSecondClick}
            className={`${styles.button} bg-white text-[#032426] px-4 py-1 rounded hover:bg-gray-200 transition cursor-pointer`}
          >
            შესვლა
          </button>
        </nav>

        {/* როლის მოდალი */}
        {click.header && activeComponent === "second" && (
          <div className="absolute top-[117px] right-2 z-50">
            <Role />
          </div>
        )}
      </header>
    </>
  );
}
