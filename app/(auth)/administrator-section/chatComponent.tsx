import React, { useState, useRef, useEffect } from 'react';
import styles from "../styles/chatComponent.module.css";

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
  color?: string;
  eMail?: string;
};

type Props = {
  data: User[];
  closeChat: () => void; // Function to close the chat
};

export default function ChatComponent({ data, closeChat }: Props) {
  const seenCustomers = new Set();

  const [selectedCustomer, setSelectedCustomer] = useState<string | null>(null);
  const [message, setMessage] = useState<string>('');

  // Ref for the chat container
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Handle customer selection
  const handleCustomerClick = (customerName: string) => {
    setSelectedCustomer(customerName);
  };

  // Handle sending message
  const handleSendMessage = async () => {
    const customerData = data.find((user) => user.customer === selectedCustomer);
    if (!customerData || !customerData.eMail||!closeChat) {
      alert('მომხმარებელს არ აქვს მითითებული ელ.ფოსტა');
      return;
    }

    try {
      const response = await fetch('/api/Contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: customerData.eMail,
          text: message,
          name: customerData.customer,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        alert(result.message);
      } else {
        alert(result.error || "Failed to send message");
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error sending message');
    }
  };

  // Close the chat if clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (chatContainerRef.current && !chatContainerRef.current.contains(event.target as Node)) {
        closeChat(); // Call the closeChat function passed as a prop
      }
    };

    // Add event listener
    document.addEventListener('mousedown', handleClickOutside);

    // Clean up the event listener on component unmount
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [closeChat]);
  function imageClose(event: React.MouseEvent<HTMLImageElement>){
     event.stopPropagation(); 
  }
  return (
    <div className={styles.chatContainer} ref={chatContainerRef}>
      <div className={styles.part1}>
        <h3>ჩათი</h3>
        {data.map((item, index) => {
          if (seenCustomers.has(item.customer)) {
            return null;
          }
          seenCustomers.add(item.customer);

          return (
            <div
              key={index}
              className={styles.chatItem}
              onClick={() => handleCustomerClick(item.customer)}
            >
              <div className={selectedCustomer === item.customer ? styles.boxName : ""}>
                <span className={styles.customerName}>{item.customer}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className={styles.part2}>
        {selectedCustomer && <span className={styles.selectedCustomer}>{selectedCustomer}</span>}
        <div className={styles.line}></div>

        <div className={styles.sendBox}>
          <input
            className={styles.input}
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type a message..."
          />
          <button className={styles.send} onClick={handleSendMessage}>
            <div onClick={imageClose}>
            <img onClick={closeChat}  className={styles.iqsi} src="images.png" alt="iqsi" />
            </div>
            <span>Send</span>
          </button>
        </div>
      </div>
    </div>
  );
}
