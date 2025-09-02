import React from "react";
import styles from "../styles/Cataloge.module.css";
import data from "../../ice-creams.json";
import Image from "next/image";
import Link  from "next/link";

export default function Catalog() {
  return (
    <>
      <h1
        className={
          styles.cataloge
        }
      >
        კატალოგი
      </h1>
      <div
        className={`${styles.cataloge1} flex flex-wrap  justify-center gap-[28px] text-center relative `}
      >
        {data.catalog.map(
          (
            item
          ) => (
            <div
              key={
                item.id
              }
              className={`  ${styles.items} flex flex-col justify-between  `}
            >
              <Image
                className={` ${styles.imageProducts} rounded-md `}
                src={
                  item.image
                }
                alt={
                  item.name
                }
                width={
                  300
                }
                height={
                  200
                }
              />
              <h3
                className={` ${styles.name} text-lg font-semibold mt-2`}
              >
                {
                  item.name
                }
              </h3>
              <p
                className={`${styles.description} ext-sm text-gray-600`}
              >
                {
                  item.description
                }
              </p>
              <p
                className={`${styles.price} mt-2 font-bold text-[#003A46]`}
              >
                {
                  item.price
                }
              </p>
            </div>
          )
        )}
        <div
          className={`${styles.arrow} absolute right-[120px] top-[120px] `}
        >
         <Link href="/addtoBasket/products">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="50"
            height="50"
            viewBox="0 0 68 68"
            fill="none"
          >
            <circle
              cx="34"
              cy="34"
              r="34"
              fill="#D1009D"
            />

            <path
              d="M19 36H49C49.97 36 50.75 35.22 50.75 34.25C50.75 33.28 49.97 32.5 49 32.5H19C18.03 32.5 17.25 33.28 17.25 34.25C17.25 35.22 18.03 36 19 36Z"
              fill="#F8E7F3"
            />

            <path
              d="M38 50C37.78 50 37.56 49.94 37.36 49.83C36.84 49.56 36.62 48.93 36.89 48.41L46.67 34L36.89 19.59C36.62 19.07 36.84 18.44 37.36 18.17C37.88 17.9 38.51 18.12 38.78 18.64L49.28 33.64C49.64 34.22 49.64 34.96 49.28 35.54L38.78 50.54C38.58 50.84 38.3 51 38 51V50Z"
              fill="#F8E7F3"
            />
          </svg>
          </Link>
        </div>
      </div>
      <h1
        className={
          styles.cataloge
        }
      >
        პოპულარული
      </h1>
      <div
        className={` flex flex-wrap  justify-center gap-[28px] text-center relative`}
      >
        {data.popular.map(
          (
            item
          ) => (
            <div
              key={
                item.id
              }
              className={`  ${styles.items} flex flex-col justify-between  `}
            >
              <Image
                className={` ${styles.imageProducts} rounded-md `}
                src={
                  item.image
                }
                alt={
                  item.name
                }
                width={
                  300
                }
                height={
                  200
                }
              />
              <h3
                className={` ${styles.name} text-lg font-semibold mt-2`}
              >
                {
                  item.name
                }
              </h3>
              <p
                className={`${styles.description} ext-sm text-gray-600`}
              >
                {
                  item.description
                }
              </p>
              <p
                className={`${styles.price} mt-2 font-bold text-[#003A46]`}
              >
                {
                  item.price
                }
              </p>
            </div>
          )
        )}
        <div className={` ${styles.arrow} absolute right-[120px] top-[120px]`}>
          <Link href="/addtoBasket/products">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="50"
            height="50"
            viewBox="0 0 68 68"
            fill="none"
          >
            <circle
              cx="34"
              cy="34"
              r="34"
              fill="#D1009D"
            />

            <path
              d="M19 36H49C49.97 36 50.75 35.22 50.75 34.25C50.75 33.28 49.97 32.5 49 32.5H19C18.03 32.5 17.25 33.28 17.25 34.25C17.25 35.22 18.03 36 19 36Z"
              fill="#F8E7F3"
            />

            <path
              d="M38 50C37.78 50 37.56 49.94 37.36 49.83C36.84 49.56 36.62 48.93 36.89 48.41L46.67 34L36.89 19.59C36.62 19.07 36.84 18.44 37.36 18.17C37.88 17.9 38.51 18.12 38.78 18.64L49.28 33.64C49.64 34.22 49.64 34.96 49.28 35.54L38.78 50.54C38.58 50.84 38.3 51 38 51V50Z"
              fill="#F8E7F3"
            />
          </svg>
          </Link>
        </div>
      </div>
    </>
  );
}
