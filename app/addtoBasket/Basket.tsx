import React from "react";
import Image from "next/image";
import styles from "./products/products.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimes } from "@fortawesome/free-solid-svg-icons";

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

type BasketProps = {
  selectedProduct: Product | null;
  clickedPosition: Position | null;
  quantity: number;
  setQuantity: (val: number) => void;
  handleClick: () => void;
  addtoBasket: () => void;
  toggleCart:()=>void
  cart: { product: Product; quantity: number }[];
  isCartOpen: boolean;
  totalPrice:number
};

export default function Basket({
  selectedProduct,
  clickedPosition,
  quantity,
  setQuantity,
  handleClick,
  addtoBasket,
  toggleCart,
  cart,
  isCartOpen,
  totalPrice
}: BasketProps) {
  return (
    <>
      {/* დეტალური ყუთი არჩეული პროდუქტის */}
      {selectedProduct && clickedPosition && (
        <div
          className={styles.clickedPicture}
          style={{
            position: "absolute",
            top: clickedPosition.top,
            left: clickedPosition.left,
            width: clickedPosition.width,
            height: clickedPosition.height,
            backgroundColor: "white",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            borderRadius: "8px",
            padding: "10px",
            zIndex: 10,
            cursor: "default",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <FontAwesomeIcon
            onClick={handleClick}
            className={styles.shut}
            icon={faTimes}
          />
          <Image
            src={selectedProduct.img}
            alt="Selected product"
            width={clickedPosition.width}
            height={clickedPosition.height * 0.65}
            style={{ borderRadius: "8px", objectFit: "cover" }}
            className={styles.image}
          />
          <p className={styles.colorPrice}>{selectedProduct.price}</p>

          <label
            htmlFor="quantityInput"
            style={{ display: "block", marginTop: "10px" }}
          >
            რაოდენობა:
          </label>
          <input
            id="quantityInput"
            type="number"
            min={1}
            value={quantity}
            onChange={(e) => {
              const val = parseInt(e.target.value, 10);
              if (!isNaN(val) && val > 0) setQuantity(val);
            }}
            style={{
              width: "80%",
              padding: "6px",
              fontSize: "14px",
              borderRadius: "4px",
              border: "1px solid #ccc",
              marginTop: "5px",
            }}
            className={styles.input}
          />
          <button className={styles.button} onClick={addtoBasket}>
            კალათაში დამატება
          </button>
        </div>
      )}

      {/* კალათა */}
      {isCartOpen && (
        <div className={styles.cartBox}>
          <h3> <FontAwesomeIcon
            onClick={toggleCart}
            className={styles.shut}
            icon={faTimes}
          />🛒 ჩემი კალათა</h3>
          {cart.length === 0 ? (
            <p>კალათა ცარიელია</p>
          ) : (
            <ul>
              {cart.map((item, index) => (
                <li key={index} className={styles.cartItem}>
                  <Image
                    src={item.product.img}
                    alt="Product"
                    width={60}
                    height={40}
                    style={{ objectFit: "cover", borderRadius: "4px" }}
                  />
                  <span style={{ marginLeft: "10px" }}>{item.product.price}</span>
                  <span style={{ marginLeft: "10px" }}>
                    რაოდენობა: {item.quantity}
                  </span>
                  
                </li>
                
              ))}
                <p style={{ fontWeight: 'bold', marginTop: '10px', color:'red'}}>
                      ჯამი: {totalPrice.toFixed(2)} GEL
                    </p>
            </ul>
          )}
        </div>
      )}
    </>
  );
}
