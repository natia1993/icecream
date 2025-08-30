"use client";
import React, {
  useState,
} from "react";
import styles from "../styles/distributor-page.module.css";
import Link from "next/link";
// import { Main } from "next/document";
import Mainsection from "../distributor-sections/main-section/Mainsection";
import Delivery from "../distributor-sections/delivery/secondPage";
// import Deliverymap from "../distributor-sections/deliveryMap/Maps";
import Maps from "../distributor-sections/deliveryMap/Maps";

export default function Page() {
  const [
    activeSection,
    setActiveSection,
  ] =
    useState<string>(
      "main"
    ); // Default section is 'main'

  function handleSectionClick(
    section: string
  ) {
    if (
      activeSection !==
      section
    ) {
      setActiveSection(
        section
      ); // Change the active section
    }
  }

  return (
    <div
      className={
        styles.body
      }
    >
      <header
        className={
          styles.color
        }
      >
        <div>
          ადმინისტრატორი
        </div>
        <div>
          <Link
            className={
              styles.ukan
            }
            href="/"
          >
            გამოსვლა
          </Link>
        </div>
      </header>

      <div
        className={
          styles.parentdafa
        }
      >
        {/* სახლის აიკონი */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="15"
          viewBox="0 0 14 15"
          fill="none"
        >
          <path
            d="M1 5.22233L7 0.555664L13 5.22233V12.5557C13 12.9093 12.8595 13.2484 12.6095 13.4985C12.3594 13.7485 12.0203 13.889 11.6667 13.889H2.33333C1.97971 13.889 1.64057 13.7485 1.39052 13.4985C1.14048 13.2484 1 12.9093 1 12.5557V5.22233Z"
            stroke="#04A4C5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5.00012 13.8893V7.2226H9.00012V13.8893"
            stroke="#04A4C5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span
          className={
            styles.dafa
          }
        >
          დაფა
        </span>
      </div>

      <div
        className={
          styles.flex
        }
      >
        {/* Main section button */}
        <div
          className={`${
            styles.incontainer
          } ${
            activeSection ===
            "main"
              ? styles.active
              : ""
          }`}
          onClick={() =>
            handleSectionClick(
              "main"
            )
          }
        >
          <span>
            მთავარი
          </span>
        </div>

        {/* Roles management section button */}
        <div
          className={`${
            styles.incontainer
          } ${
            activeSection ===
            "role"
              ? styles.active
              : ""
          }`}
          onClick={() =>
            handleSectionClick(
              "task"
            )
          }
        >
          <span>
            მიწოდების
            დავალებები
          </span>
        </div>

        {/* System settings section button */}
        <div
          className={`${
            styles.incontainer
          } ${
            activeSection ===
            "system"
              ? styles.active
              : ""
          }`}
          onClick={() =>
            handleSectionClick(
              "map"
            )
          }
        >
          <span>
            რუკა
          </span>
        </div>
      </div>

      {/* Content based on active section */}
      <div
        className={
          styles.content
        }
      >
        {activeSection ===
          "main" && (
          <div>
            <Mainsection />
          </div>
        )}
        {activeSection ===
          "task" && (
          <div
            className={
              styles.roleContent
            }
          >
          <Delivery/>
          </div>
        )}
        {activeSection ===
          "map" && (
          <div
            className={
              styles.systemContent
            }
          >
          <div>
            <Maps/>
          </div>
            
          </div>
        )}
      </div>
    </div>
  );
}
