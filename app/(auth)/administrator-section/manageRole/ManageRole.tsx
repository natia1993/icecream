import React, { useEffect, useState } from 'react';
import styles from "../../styles/managerole.module.css";
import Rolepage from '../rolepage';

interface Users {
  id: string;
  name: string;
  role: string;
  status: string;
  email?: string;
  number?: string;
  history?: string;
  fullname?: string;
}

export default function Mainsection() {
  const [users, setUsers] = useState<Users[]>([]); // ingredients data
  const [selectedUser, setSelectedUser] = useState<Users | null>(null);
  const [show, setShow] = useState<boolean>(false);

  const fetchIngredients = async () => {
    try {
      const response = await fetch("/api/fake-users");
      const data = await response.json();
      console.log("fake-users", data);
      setUsers(data.users);
    } catch {
      alert('Failed to load users');
    }
  };

  // useEffect to fetch ingredients initially
  useEffect(() => {
    fetchIngredients(); // Initial fetch when the component mounts
  }, []);

  function handleClick(user: Users) {
    setSelectedUser(user);
    setShow(!show);
  }

  const handleSaveRole = (id: string, newRole: string) => {
    setUsers(users.map(user =>
      user.id === id ? { ...user, role: newRole } : user
    ));
    setSelectedUser(prev => prev && { ...prev, role: newRole });
    setShow(false);  // Close the role editing window
  };

  return (
    <>
      {show ? (
        <Rolepage user={selectedUser || { id: '', name: '', role: '', status: '' }} onSaveRole={handleSaveRole} />
      ) : (
        <section className={styles.secparent}>
          <div className={styles.card}>
            <div className={styles.headPar}>
              <h2 className={styles.headchart}>მომხმარებლების/როლების მართვა</h2>
            </div>

            <div className={styles.mainChoise}>
              <span>სახელი</span>
              <span>როლი</span>
              <span>კონტაქტი</span>
              <span>სტატუსი</span>
            </div>

            {users.map((user) => (
              <div className={styles.users} key={user.id}>
                <div className={styles.userName}>
                  <span onClick={() => handleClick(user)}>{user.name}</span>
                </div>

                <span>{user.role}</span>

                <div className={styles.svg}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M13.6484 3H4.35156C3.05273 3 2 4.05273 2 5.35156V14.6484C2 15.9473 3.05273 17 4.35156 17H13.6484C14.9473 17 16 15.9473 16 14.6484V5.35156C16 4.05273 14.9473 3 13.6484 3ZM13.0852 13.0406L12.9266 13.1992C11.5813 14.5445 9.41289 14.5855 8.01836 13.2922C7.20078 12.5348 6.41055 11.7445 5.64766 10.9188C4.3543 9.52422 4.39531 7.35586 5.74063 6.00781L5.77617 5.97227C6.06055 5.68789 6.52539 5.68789 6.80977 5.97227L8.15508 7.32031C8.43945 7.60469 8.43945 8.06953 8.15508 8.35391L7.6082 8.90078C7.37852 9.12773 7.34297 9.48594 7.5207 9.75664C7.98828 10.4621 8.54609 11.0336 9.20234 11.452C9.46484 11.6188 9.80391 11.5887 10.0336 11.3809L10.7828 10.6918C11.0699 10.4266 11.5184 10.4348 11.7945 10.7137L13.0852 12.0043C13.3723 12.2914 13.3723 12.7535 13.0852 13.0406Z" fill="white"/>
                  </svg>
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="15" viewBox="0 0 14 15" fill="none">
                    <path fillRule="evenodd" clipRule="evenodd" d="M1.78952 0C0.803336 0 0 0.878673 0 1.95741V10.0996C0 11.1783 0.803336 12.0571 1.78952 12.0571H3.27805C3.52669 12.0571 3.72179 12.2705 3.72179 12.5425V14.1707C3.72179 14.7756 4.32823 15.1856 4.82286 14.9151L9.44641 12.3863C9.84233 12.1698 10.2789 12.0571 10.7215 12.0571H12.2105C13.1967 12.0571 14 11.1783 14 10.0996V1.95741C14 0.878673 13.1967 0 12.2105 0H1.78952ZM2.53368 3.25669H11.4659C11.5457 3.25669 11.6222 3.29135 11.6786 3.35305C11.735 3.41475 11.7667 3.49844 11.7667 3.5857C11.7667 3.67296 11.735 3.75664 11.6786 3.81834C11.6222 3.88004 11.5457 3.91471 11.4659 3.91471H2.53368C2.4539 3.91471 2.3774 3.88004 2.32099 3.81834C2.26459 3.75664 2.2329 3.67296 2.23289 3.5857C2.2329 3.49844 2.26459 3.41475 2.32099 3.35305C2.3774 3.29135 2.4539 3.25669 2.53368 3.25669ZM2.53368 5.69932H11.4659C11.5457 5.69932 11.6222 5.73399 11.6786 5.79569C11.735 5.85739 11.7667 5.94107 11.7667 6.02833C11.7667 6.11559 11.735 6.19927 11.6786 6.26097C11.6222 6.32267 11.5457 6.35734 11.4659 6.35734H2.53368C2.4539 6.35734 2.3774 6.32267 2.32099 6.26097C2.26459 6.19927 2.2329 6.11559 2.23289 6.02833C2.2329 5.94107 2.26459 5.85739 2.32099 5.79569C2.3774 5.73399 2.4539 5.69932 2.53368 5.69932ZM2.53368 8.14201H11.4659C11.5457 8.14201 11.6222 8.17668 11.6786 8.23838C11.735 8.30008 11.7667 8.38376 11.7667 8.47102C11.7667 8.55828 11.735 8.64196 11.6786 8.70366C11.6222 8.76536 11.5457 8.80003 11.4659 8.80003H2.53368C2.4539 8.80003 2.3774 8.76536 2.32099 8.70366C2.26459 8.64196 2.2329 8.55828 2.23289 8.47102C2.2329 8.38376 2.26459 8.30008 2.32099 8.23838C2.3774 8.17668 2.4539 8.14201 2.53368 8.14201Z" fill="white"/>
                  </svg>
                </div>
                <div className={styles.statusdiv}>
                  <svg className={styles.circlesvg} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <circle cx="8" cy="8" r="8" fill={user.status === 'აქტიური' ? '#04FF80' : '#F00'} />
                  </svg>
                  <span>{user.status}</span>
                </div>
                <div>
                  <hr className={styles.hr} />
                </div>
              </div>
            ))}

            <div>
              <svg xmlns="http://www.w3.org/2000/svg" width="29" height="29" viewBox="0 0 29 29" fill="none">
                <rect width="29" height="29" rx="8" fill="#001519" />
                <path d="M11.3121 14.8417C10.6987 14.4482 10.6987 13.5518 11.3121 13.1583L15.21 10.6578C15.8756 10.2308 16.75 10.7087 16.75 11.4994L16.75 16.5006C16.75 17.2913 15.8756 17.7692 15.2101 17.3422L11.3121 14.8417Z" fill="#D9D9D9"/>
              </svg>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
