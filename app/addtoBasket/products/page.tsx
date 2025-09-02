"use client";

import Image from "next/image";
import styles from "./products.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart, faBasketShopping } from "@fortawesome/free-solid-svg-icons";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Basket from "../Basket";

type Product = {
  img: string;
  price: string;
};

type Position = {
  top: number;
  left: number;
  width: number;
  height: number;
};

export default function Page() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState<number>(1);
  const [clickedPosition, setClickedPosition] = useState<Position | null>(null);
  const [cart, setCart] = useState<{ product: Product; quantity: number }[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const productRefs = useRef<(HTMLDivElement | null)[]>([]);

  const productList: Product[] = [
    { img: "/ice1.jpg", price: "10 GEL" },
    { img: "/ice2.jpg", price: "11 GEL" },
    { img: "/ice3.jpg", price: "13 GEL" },
    { img: "/ice4.jpg", price: "15 GEL" },
    { img: "/ice5.jpg", price: "10 GEL" },
    { img: "/ice6.jpg", price: "9 GEL" },
    { img: "/ice7.jpg", price: "8 GEL" },
    { img: "/ice8.jpg", price: "9 GEL" },
    { img: "/escimo.jpg", price: "8 GEL" },
  ];

  // სურათის დაჭერის ლოგიკა — იღებს სურათის პოზიციას
  const onProductClick = (product: Product, index: number) => {
    setSelectedProduct(product);
    setQuantity(1);
    setIsCartOpen(false); // კალათა დახურე როცა სურათს დააჭერ
    if (productRefs.current[index]) {
      const rect = productRefs.current[index]!.getBoundingClientRect();
      const containerRect = containerRef.current!.getBoundingClientRect();

      setClickedPosition({
        top: rect.top - containerRect.top,
        left: rect.left - containerRect.left,
        width: rect.width,
        height: rect.height,
      });
    }
  };
  

  // ბლური სხვა სურათებზე
  const isBlurred = (product: Product) =>
    selectedProduct !== null && selectedProduct.img !== product.img;

  // კლიკი კალათის აიქონზე - კალათის გახსნა/დახურვა
  const toggleCart = () => {
    setIsCartOpen((prev) => !prev);
    setSelectedProduct(null);
    setClickedPosition(null);
  };

  // კალათაში დამატების ფუნქცია
  const addtoBasket = () => {
    if (!selectedProduct) return;

    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex(
        (item) => item.product.img === selectedProduct.img
      );

      if (existingIndex !== -1) {
        // პროდუქტი უკვე არის კალათაში, რაოდენობა ვაახალო
        const updatedCart = [...prevCart];
        updatedCart[existingIndex].quantity += quantity;
        return updatedCart;
      } else {
        // ახალი პროდუქტი კალათაში
        return [...prevCart, { product: selectedProduct, quantity }];
      }
    });

    // დამატების შემდეგ დახურე სურათის დეტალები
    setSelectedProduct(null);
    setClickedPosition(null);

    // და ასევე კალათა გახსენი, რომ მომხმარებელს დაუფიქსირდეს
    setIsCartOpen(true);
  };

  // კლიკი სხვა ადგილას => დახურე სელექცია
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setSelectedProduct(null);
        setClickedPosition(null);
      }
    }

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);
  function getPriceNumber(priceStr: string): number {
  return Number(priceStr.replace(/[^\d.]/g, ''));
}

const totalPrice = cart.reduce((acc, item) => {
  return acc + getPriceNumber(item.product.price) * item.quantity;
}, 0);

  return (
    <section className={styles.parentBox} style={{ position: "relative" }}>
      <div className={styles.header}>
        <div className={styles.spaceHome}>
          <Link style={{ textDecoration: "none" }} href="/">
            <span>Home</span>
          </Link>
        </div>

        <FontAwesomeIcon
          icon={faBasketShopping}
          className={styles.basket}
          onClick={(e) => {
            e.stopPropagation();
            toggleCart();
          }}
        />
      </div>

      <h1 className={styles.title}>
        Taste the Chill, Feel the Joy{" "}
        <FontAwesomeIcon icon={faHeart} className={styles.tinyIcon} />
      </h1>

      <div className={styles.ice} ref={containerRef}>
        {productList.map((product, index) => (
          <div
            key={index}
                ref={(el) => {
                   productRefs.current[index] = el;
                      }}         
               onClick={(e) => {
              e.stopPropagation();
              onProductClick(product, index);
            }}
            className={`${styles.parentIces} ${
              isBlurred(product) ? styles.blurred : ""
            }`}
            style={{
              marginBottom: "20px",
              textAlign: "center",
              cursor: "pointer",
            }}
          >
            <Image
              className={styles.iceimg}
              src={product.img}
              alt={`Product ${index + 1}`}
              width={400}
              height={250}
            />
            <p className={styles.colorPrice}>{product.price}</p>
          </div>
        ))}

        {/* Basket კომპონენტი */}
        <Basket
          selectedProduct={selectedProduct}
          clickedPosition={clickedPosition}
          quantity={quantity}
          setQuantity={setQuantity}
          handleClick={() => {
            setSelectedProduct(null);
            setClickedPosition(null);
          }}
          addtoBasket={addtoBasket}
          cart={cart}
          isCartOpen={isCartOpen}
          totalPrice={totalPrice}
          toggleCart={toggleCart}
        />
      </div>
    </section>
  );
}
