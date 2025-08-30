import React, { useEffect, useState } from 'react';
import styles from "../styles/seeDetailadd.module.css";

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
  color?: string; // Added color as an optional property
};

type Props = {
  setData: React.Dispatch<React.SetStateAction<User[]>>; // State update function for orders
  setClicked: React.Dispatch<React.SetStateAction<boolean>>; // Show toggle state
};

export default function SeaDeatailAdd({ setData, setClicked }: Props) {
  const [customer, setCustomer] = useState('');
  const [orderNumber, setOrderNumber] = useState<string>(''); 
  const [number, setNumber] = useState('');
  const [address, setAddress] = useState('');
  const [time, setTime] = useState('');
  const [product, setProduct] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [price, setPrice] = useState<number | undefined>(undefined);
  const [note, setNote] = useState('');
  const [totalPrice, setTotalPrice] = useState<number>();
  const [status, setStatus] = useState('');
  const [color, setColor] = useState('');

  const colorMap: { [key: string]: string } = {
    green: styles.green,
    blue: styles.blue,
    yellow: styles.yellow,
    violet: styles.violet,
  };

  const colorCodes: { [key: string]: string } = {
    green: '#04FF80',
    blue: '#71AFF0',
    yellow: '#FFF70F',
    violet: '#8A2BE2',
  };

  const list = [
    { color: "green", text: "დასრულებული" },
    { color: "yellow", text: "გადამუშავდება" },
    { color: "blue", text: "ახალი შეკვეთა" },
    { color: "violet", text: "დამუშავება" }
  ];

  function statusClick(selectedStatus: string, selectedColor: string) {
    setStatus(selectedStatus);
    setColor(selectedColor);
  }

  const [errors, setErrors] = useState({
    customer: false,
    time: false,
    number: false,
    address: false,
    product: false,
    price: false,
    quantity: false,
    orderNumber: false,
    status: false
  });

  useEffect(() => {
    if (price !== undefined) {
      setTotalPrice(quantity * price);
    }
  }, [quantity, price]);

  const validateField = (field: string, value: string) => {
    if (value.trim() === '') {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [field]: true,
      }));
    } else {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [field]: false,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors = {
      customer: !customer,
      product: !product,
      time: !time,
      price: price === undefined || price <= 0,
      quantity: quantity <= 0,
      number: !number,
      address: !address,
      orderNumber: !orderNumber, 
      status: !status
    };

    setErrors(newErrors);

    if (Object.values(newErrors).includes(true)) return;

    const newOrder = {
      customer,
      number,
      address,
      time,
      product,
      quantity,
      price,
      totalPrice,
      note,
      orderNumber,
      status,
      color,
    };

    try {
      const response = await fetch('/api/comunication-users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newOrder),
      });

      if (!response.ok) {
        throw new Error('Failed to create order');
      }

      const result = await response.json();
      setData((prevData) => [...prevData, result.newOrder]);
      setClicked(false);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <div className={styles.formContainer}>
      <div className={styles.textBox}>
        <h3>შეკვეთის დამატება</h3>
        <h3 className={styles.formHeader}>შეკვეთის რედაქტირება</h3>
      </div>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.inputBox}>
          <div className={styles.formField}>
            <label>შეკვეთის ნომერი</label>
            <input
              type="text"
              value={orderNumber}
              onChange={(e) => {
                setOrderNumber(e.target.value);
                validateField('orderNumber', e.target.value);
              }}
              className={`${styles.inputField} ${errors.orderNumber ? styles.error : ''}`}
            />
            {errors.orderNumber && <span className={styles.errorMessage}>შეკვეთის ნომერი სავალდებულოა</span>}
          </div>

          <div className={styles.formField}>
            <label>სახელი</label>
            <input
              type="text"
              value={customer}
              onChange={(e) => {
                setCustomer(e.target.value);
                validateField('customer', e.target.value);
              }}
              className={`${styles.inputField} ${errors.customer ? styles.error : ''}`}
            />
            {errors.customer && <span className={styles.errorMessage}>სახელი სავალდებულოა</span>}
          </div>
        </div>

        <div className={styles.inputBox}>
          <div className={styles.formField}>
            <label>ტელეფონის ნომერი</label>
            <input
              type="tel"
              value={number}
              onChange={(e) => {
                setNumber(e.target.value);
                validateField('number', e.target.value);
              }}
              className={`${styles.inputField} ${errors.number ? styles.error : ''}`}
            />
            {errors.number && <span className={styles.errorMessage}>ტელეფონი სავალდებულოა</span>}
          </div>

          <div className={styles.formField}>
            <label>მიწოდების თარიღი</label>
            <input
              type="date"
              value={time}
              onChange={(e) => {
                setTime(e.target.value);
                validateField('time', e.target.value);
              }}
              className={`${styles.inputField} ${errors.time ? styles.error : ''}`}
            />
            {errors.time && <span className={styles.errorMessage}>მიტანის დრო სავალდებულოა</span>}
          </div>
        </div>

        <div className={styles.inputBox}>
          <div className={styles.formField}>
            <label>ერთეულის ფასი</label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className={`${styles.inputField} ${errors.price ? styles.error : ''}`}
            />
            {errors.price && <span className={styles.errorMessage}>ფასი სავალდებულოა</span>}
          </div>

          <div className={styles.formField}>
            <label>მისამართი</label>
            <input
              type="text"
              value={address}
              onChange={(e) => {
                setAddress(e.target.value);
                validateField('address', e.target.value);
              }}
              className={`${styles.inputField} ${errors.address ? styles.error : ''}`}
            />
            {errors.address && <span className={styles.errorMessage}>მისამართი სავალდებულოა</span>}
          </div>
        </div>

        <div className={styles.inputBox}>
          <div className={styles.formField}>
            <label>პროდუქტი</label>
            <input
              type="text"
              value={product}
              onChange={(e) => {
                setProduct(e.target.value);
                validateField('product', e.target.value);
              }}
              className={`${styles.inputField} ${errors.product ? styles.error : ''}`}
            />
            {errors.product && <span className={styles.errorMessage}>პროდუქტი სავალდებულოა</span>}
          </div>

          <div className={styles.formField}>
            <label>რაოდენობა</label>
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className={`${styles.inputField} ${errors.quantity ? styles.error : ''}`}
            />
            {errors.quantity && <span className={styles.errorMessage}>რაოდენობა სავალდებულოა</span>}
          </div>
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
        <div className={styles.inputBox}>

          <div className={styles.formField}>
            <label>შენიშვნა</label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className={styles.inputField1}
            />
          </div>

          <div className={styles.status}>
            <p>სტატუსი</p>
            {list.map((arr, index) => (
              <div key={index} className={styles.space}>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <circle cx="9" cy="9" r="9" fill={colorCodes[arr.color] || 'green'} />
                </svg>
                <span 
                  onClick={() => statusClick(arr.text, arr.color)} 
                  className={colorMap[arr.color]}>
                  {arr.text}
                </span>
              </div>
            ))}
             {errors.status && <span className={styles.errorMessage}>სტატუსი სავალდებულოა</span>}
          </div>
        </div> 

        <div className={styles.submitBtn}>
          <button type="submit">დამატება</button>
          <button type="button" onClick={() => setClicked(false)}>
            გაუქმება
          </button>
        </div>
      </form>
    </div>
  );
}
