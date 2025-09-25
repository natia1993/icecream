"use client";
import React from "react";
import styles from "../styles/Description.module.css";
import Image from "next/image";
import Role from "../role/Role";
import { useRole } from "../context/RoleContext";

export default function Description() {
  const {
    click,
    setClick,
    activeComponent,
    setActiveComponent,
  } =
    useRole();

  const handleClick =
    () => {
      // toggle click.description
      setClick(
        (
          prev
        ) => ({
          ...prev,
          description:
            !prev.description,
          header:
            false, // optional: ერთი ერთდროულად
        })
      );
    };

  const handleFirstClick =
    () => {
      // toggle component activation
      setActiveComponent(
        activeComponent ===
          "first"
          ? null
          : "first"
      );
    };

  return (
    <section className={`${styles.mainSection}`} >
    <div
   
      className={`${styles.main} flex justify-center `}
    >
      <div>
        <h1
          className={
            styles.text
          }
        >
          <span
            className={
              styles.namdvili
            }
          >
            ნამდვილი{" "}
          </span>
          სიამოვნება
          ყველა{" "}
          <span
            className={
              styles.gemo
            }
          >
            გემოში!
          </span>
        </h1>
        <p
          className={
            styles.sheqmna
          }
        >
          ჩვენ
          ვქმნით
          ნაყინს,
          რომელიც
          არა
          მხოლოდ
          სიამოვნებას
          გაძლევს,
          არამედ
          თბილ
          ისტორიასაც
          მოგიყვება
          —
          ბუნებრივი
          ინგრედიენტებით
          და
          სიყვარულით
          შექმნილი.
        </p>

        <h3
          onClick={() => {
            handleClick();
            handleFirstClick();
            console.log(
              activeComponent
            );
          }}
          className={`${styles.shesvla} cursor-pointer rounded-[8px] border border-[#04AED2] px-[24px] py-[12px]`}
        >
          შესვლა
          სისტემაში
        </h3>
      </div>
      <div className={styles.images}>
    <Image
        className={
          styles.ice
        }
        src="/nayini2.png"
        alt="ნაყინი"
        width={
          500
        }
        height={
          300
        }
      />
      <Image  className={
          styles.ice1
        }
        src="/nayini1.png"
        alt="ნაყინი"
        width={
          500
        }
        height={
          300
        }/>
  </div>
      

      {/* Show Role only if description is clicked and "first" is active */}
      {click.description &&
        activeComponent ===
          "first" && (
          <div className={styles.absolute}>
            <Role />
          </div>
        )}
    </div>
    </section>
  );
}
