import React, { useState, useEffect } from 'react';
import styles from "../styles/seeDeatail.module.css";

type User = {
  id: string;
  orderNumber: string;
  product: string;
  customer: string;
  status: string;
  details: string;
  number?: string;
  address?: string;
  time?: string;
  price?: number;
  quantity?: number;
  note?: string;
};

type Props = {
  data: User[];
  index: number;
  setData: React.Dispatch<React.SetStateAction<User[]>>;
  setShow: React.Dispatch<React.SetStateAction<boolean>>; // Show toggle state
};

export default function SeeDetail({ index, data, setData, setShow }: Props) {
  const user = data[index]; // აიღეთ კონკრეტული User-ს მონაცემები

  const [customer, setCustomer] = useState(user.customer);
  const [number, setNumber] = useState(user.number || '');
  const [address, setAddress] = useState(user.address || '');
  const [time, setTime] = useState(user.time || '');
  const [product, setProduct] = useState(user.product);
  const [quantity, setQuantity] = useState(user.quantity || 1);
  const [price, setPrice] = useState(user.price || 0);
  const [note, setNote] = useState(user.note || '');
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    setTotalPrice(quantity * price);
  }, [quantity, price]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const updatedData = {
      customer,
      number,
      address,
      time,
      product,
      quantity,
      price,
      totalPrice,
      note,
    };

    try {
      const response = await fetch(`/api/comunication-users/${data[index].id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedData),
      });

      if (!response.ok) {
        throw new Error('Failed to update order');
      }

      const result = await response.json();

      // Only update the changed user's data in the state
      setData(prevData =>
        prevData.map((user, i) =>
          i === index ? { ...user, ...updatedData } : user
        )
      );

      // Close the modal after successful update
      setShow(false);  // Close the modal after update

      console.log('Order updated successfully:', result);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <div className={styles.formContainer}>
      <div className={styles.textBox}>
        <h3>დეტალები/რედაქტირება</h3>
        <h3 className={styles.formHeader}>შეკვეთის რედაქტირება</h3>
      </div>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formField}>
          <label>სახელი</label>
          <input
            type="text"
            value={customer}
            onChange={(e) => setCustomer(e.target.value)}
            className={styles.inputField}
          />
        </div>

        <div className={styles.formField}>
          <label>ტელეფონი</label>
          <input
            type="text"
            value={number}
            onChange={(e) => setNumber(e.target.value)}
            className={styles.inputField}
          />
        </div>

        <div className={styles.formField}>
          <label>მისამართი</label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className={styles.inputField}
          />
        </div>

        <div className={styles.formField}>
          <label>მიტანის დრო</label>
          <input
            type="text"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className={styles.inputField}
          />
        </div>

        <div className={styles.containerflex}>
          <div className={styles.formField}>
            <label>პროდუქტი</label>
            <input
              type="text"
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              className={styles.inputField}
            />
          </div>

          <div className={styles.formField}>
            <label>რაოდენობა</label>
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className={styles.inputField}
            />
          </div>
        </div>

        <div className={styles.formField}>
          <label>ერთეულის ფასი</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className={styles.inputField}
          />
        </div>

        <div className={styles.formField}>
          <label>ჯამური ფასი</label>
          <input
            type="text"
            value={totalPrice}
            readOnly
            className={styles.inputField}
          />
        </div>

        <div className={styles.formField}>
          <label>შენიშვნა</label>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className={styles.inputField}
          />
        </div>

        <div className={styles.submitBtn}>
          <button type="submit">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="12" viewBox="0 0 16 12" fill="none">
            <path d="M5.47196 9.38085L14.241 0.320713C14.448 0.106904 14.6894 0 14.9653 0C15.2412 0 15.4827 0.106904 15.6896 0.320713C15.8965 0.534521 16 0.788597 16 1.08294C16 1.37728 15.8965 1.631 15.6896 1.8441L6.19624 11.6793C5.9893 11.8931 5.74788 12 5.47196 12C5.19604 12 4.95461 11.8931 4.74767 11.6793L0.29847 7.08241C0.091531 6.8686 -0.00780003 6.61488 0.000477552 6.32125C0.00875513 6.02762 0.116708 5.77354 0.324337 5.55902C0.531967 5.3445 0.77788 5.23759 1.06208 5.23831C1.34627 5.23902 1.59184 5.34592 1.79878 5.55902L5.47196 9.38085Z" fill="white" fill-opacity="0.9"/>
             </svg>
            რედაქტირება</button>
          <button type="button" onClick={() => setShow(false)}>
           <svg xmlns="http://www.w3.org/2000/svg" width="17" height="18" viewBox="0 0 17 18" fill="none">
           <path fillRule="evenodd" clipRule="evenodd" d="M0.707078 1.29304C1.0976 0.90252 1.73077 0.90252 2.12129 1.29304L16.1213 15.293C16.5118 15.6836 16.5118 16.3167 16.1213 16.7073C15.7308 17.0978 15.0976 17.0978 14.7071 16.7073L0.707078 2.70726C0.316553 2.31673 0.316554 1.68357 0.707078 1.29304Z" fill="white" fill-opacity="0.8"/>
           <path fillRule="evenodd" clipRule="evenodd" d="M16.1213 1.29304C15.7308 0.90252 15.0976 0.90252 14.7071 1.29304L0.707078 15.293C0.316554 15.6836 0.316553 16.3167 0.707078 16.7073C1.0976 17.0978 1.73077 17.0978 2.12129 16.7073L16.1213 2.70726C16.5118 2.31673 16.5118 1.68357 16.1213 1.29304Z" fill="white" fill-opacity="0.8"/>
          </svg>
            გაუქმება
          </button>
        </div>
      </form>
    </div>
  );
}
