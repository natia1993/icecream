import React, { useState, useEffect } from 'react';
import styles from "../../styles/Inventar.module.css";
import { Ingredient } from "../Inventar/ingredienttype"; // Ingredient type import

export default function Inventar() {
  const [selectedItem, setSelectedItem] = useState<boolean>(false);
  const [ingredientName, setIngredientName] = useState<string>(''); // პროდუქტის სახელი
  const [amount, setAmount] = useState<string>(''); // პროდუქტის რაოდენობა
  const [sufficiency, setSufficiency] = useState<string>(''); // პროგნოზირებული საკმარისობა
  const [note, setNote] = useState<string>(''); // შენიშვნა
  const [ingredientsData, setIngredientsData] = useState<Ingredient[]>([]); // ingredients data

  // Fetch ingredients from the API when the component mounts
  const fetchIngredients = async () => {
    try {
      const response = await fetch("/api/products");
      const data = await response.json();
      console.log("Ingredients loaded:", data);
      setIngredientsData(data.data); // Update ingredientsData after fetching
    } catch {
      alert('Failed to load ingredients');
    }
  };

  // useEffect to fetch ingredients initially
  useEffect(() => {
    fetchIngredients(); // Initial fetch when the component mounts
  }, []); // empty dependency array means it runs only once when the component mounts

  // handle form submission and send data via POST request
  const handleSubmit = async () => {
    // Check if any of the inputs is empty
    if (!ingredientName || !amount || !sufficiency) {
      alert("გთხოვთ, შევსოთ ყველა ველი!");
      return; // Do not proceed if any input is empty
    }

    let sufficiencyValue = sufficiency;
    let statusColor = '';
    let active = '';

    // determine status and color based on sufficiency value
    if (Number(sufficiency) > 3) {
      statusColor = 'green';  
      active = 'საკმარისი';
    } else if (Number(sufficiency) >= 1) {
      statusColor = 'yellow'; 
      active = 'შესავსები'; 
    } else {
      statusColor = 'red';    
      active = 'კრიტიკული';   
    }

    // format sufficiency value as needed
    if (Number(sufficiencyValue) < 1) {
      sufficiencyValue = `< ${sufficiency} დღე`
    } else {
      sufficiencyValue = `${sufficiency} დღე`
    }

    const newIngredient: Ingredient = {
      ingredient: ingredientName,
      amount: amount,
      status: active,
      statusColor: statusColor,
      date: sufficiencyValue,
      note: note,
    };

    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newIngredient), // sending ingredient data as a JSON body
      });

      if (response.ok) {
        alert('Ingredient added successfully!');
        
        // After successfully adding, fetch new data immediately
        fetchIngredients(); // Re-fetch data to include the new ingredient

        setSelectedItem(false); // Close the form after submission
      } else {
        alert('Error adding ingredient');
      }
    } catch {
      alert('Failed to add ingredient');
    }
  };

  const handleCancel = () => {
    setIngredientName('');
    setAmount('');
    setSufficiency('');
    setNote('');
    setSelectedItem(false); // Close the form
  };
  return (
    <div>
      <section className={styles.secparent}>
        <div className={styles.card}>
          <div className={styles.headPar}>
            <h1>ინგრედიენტების მართვა</h1>
          </div>

          <section>
            <div className={styles.mainBox}>
              <span>ინგრედიენტი</span>
              <span>სტატუსი</span>
              <span>საკმარისობა</span>
              <span>რაოდენობა</span>
            </div>
          </section>

          <section>
            {Array.isArray(ingredientsData) && ingredientsData.length > 0 ? (
              ingredientsData.map((item, index) => (
                <div className={styles.container} key={index}>
                  <span className={styles.span}>{item.ingredient}</span>
                  <div className={styles[item.statusColor]}>
                    <span className={styles.span}>{item.status}</span>
                  </div>
                  <span className={styles.span}>{item.date}</span>
                  <div>
                    <span className={styles.span}>{item.amount}</span>
                  </div>
                </div>
              ))
            ) : (
              <p>მონაცემები არ არის ხელმისაწვდომი</p>
            )}
          </section>

          <button className={styles.button} onClick={() => setSelectedItem(true)}>
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15" fill="none">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M3.25578 0.233845C6.07662 -0.0779484 8.92333 -0.0779484 11.7442 0.233845C13.306 0.408604 14.566 1.63647 14.7493 3.20111C15.0836 6.05732 15.0836 8.94268 14.7493 11.7989C14.566 13.3635 13.306 14.5914 11.7442 14.7662C8.92333 15.0779 6.07662 15.0779 3.25578 14.7662C1.69395 14.5914 0.43391 13.3635 0.250648 11.7989C-0.0835494 8.94298 -0.0835494 6.05793 0.250648 3.20202C0.343344 2.44188 0.690458 1.73527 1.23573 1.1967C1.78101 0.658131 2.49249 0.319171 3.25486 0.234755M7.49997 2.95535C7.68133 2.95535 7.85526 3.02728 7.9835 3.1553C8.11174 3.28332 8.18379 3.45696 8.18379 3.63801V6.81735H11.3685C11.5499 6.81735 11.7238 6.88927 11.8521 7.01729C11.9803 7.14531 12.0523 7.31895 12.0523 7.5C12.0523 7.68105 11.9803 7.85469 11.8521 7.98271C11.7238 8.11073 11.5499 8.18265 11.3685 8.18265H8.18379V11.362C8.18379 11.543 8.11174 11.7167 7.9835 11.8447C7.85526 11.9727 7.68133 12.0446 7.49997 12.0446C7.31862 12.0446 7.14469 11.9727 7.01645 11.8447C6.88821 11.7167 6.81616 11.543 6.81616 11.362V8.18265H3.63142C3.45006 8.18265 3.27613 8.11073 3.14789 7.98271C3.01965 7.85469 2.94761 7.68105 2.94761 7.5C2.94761 7.31895 3.01965 7.14531 3.14789 7.01729C3.27613 6.88927 3.45006 6.81735 3.63142 6.81735H6.81616V3.63801C6.81616 3.45696 6.88821 3.28332 7.01645 3.1553C7.14469 3.02728 7.31862 2.95535 7.49997 2.95535Z"
                fill="white"
              />
            </svg>
            დამატება
          </button>
        </div> 
      </section>

      {selectedItem && (
        <section className={styles.detailsSection}>
          <div>
            <label className={styles.paratext1}><strong>ინგრედიენტის დამატება</strong></label>
          </div>
          <div>
            <label className={styles.paratext}><strong>ინგრედიენტის სახელი:</strong></label>
            <input
              className={styles.input}
              type="text"
              value={ingredientName}
              onChange={(e) => setIngredientName(e.target.value)}
            />
          </div>
          <div>
            <label className={styles.paratext}>რაოდენობა</label>
            <input
              className={styles.input}
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
          <div>
            <label className={styles.paratext}><strong>პროგნოზირებული საკმარისობა:</strong></label>
            <input
              className={styles.input}
              type="number"
              value={sufficiency}
              onChange={(e) => setSufficiency(e.target.value)}
            />
          </div>
          <div>
            <label className={styles.paratext}><strong>შენიშვნა:</strong></label>
            <input
              className={styles.input1}
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>
          <div className={styles.buttonContainer}>
            <button className={styles.add} onClick={handleSubmit}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M5.47196 11.3808L14.241 2.32071C14.448 2.1069 14.6894 2 14.9653 2C15.2412 2 15.4827 2.1069 15.6896 2.32071C15.8965 2.53452 16 2.7886 16 3.08294C16 3.37728 15.8965 3.631 15.6896 3.8441L6.19624 13.6793C5.9893 13.8931 5.74788 14 5.47196 14C5.19604 14 4.95461 13.8931 4.74767 13.6793L0.29847 9.08241C0.091531 8.8686 -0.00780003 8.61488 0.000477552 8.32125C0.00875513 8.02762 0.116708 7.77354 0.324337 7.55902C0.531967 7.3445 0.77788 7.23759 1.06208 7.23831C1.34627 7.23902 1.59184 7.34592 1.79878 7.55902L5.47196 11.3808Z" fill="white" fill-opacity="0.9"/>
              </svg>
              დამატება
            </button>
            <button onClick={handleCancel} className={styles.cancel}>
              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="18" viewBox="0 0 17 18" fill="none">
                <path fillRule="evenodd" clipRule="evenodd" d="M0.706956 1.29292C1.09748 0.902398 1.73064 0.902398 2.12117 1.29292L16.1212 15.2929C16.5117 15.6834 16.5117 16.3166 16.1212 16.7071C15.7306 17.0977 15.0975 17.0977 14.707 16.7071L0.706956 2.70714C0.316431 2.31661 0.316431 1.68345 0.706956 1.29292Z" fill="white" fill-opacity="0.8"/>
                <path fillRule="evenodd" clipRule="evenodd" d="M16.1212 1.29292C15.7306 0.902398 15.0975 0.902398 14.707 1.29292L0.706956 15.2929C0.316432 15.6834 0.316431 16.3166 0.706956 16.7071C1.09748 17.0977 1.73065 17.0977 2.12117 16.7071L16.1212 2.70714C16.5117 2.31661 16.5117 1.68345 16.1212 1.29292Z" fill="white" fill-opacity="0.8"/>
              </svg>გაუქმება
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
