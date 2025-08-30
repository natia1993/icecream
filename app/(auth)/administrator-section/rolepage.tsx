import React, { useState } from 'react';
import styles from "../styles/rolepage.module.css";


// Interface to define the type of the user object
interface Users {
  id: string;
  name: string;
  role: string;
  status: string;
  fullname?: string;
  email?: string;
  number?: string;
  history?: string;
}

interface RolepageProps {
  user: Users | null;
  onSaveRole: (id: string, newRole: string) => void; // ახალი prop
}

export default function Rolepage({ user, onSaveRole }: RolepageProps) {
  const [isEditingRole, setIsEditingRole] = useState(false);
  const [newRole, setNewRole] = useState(user?.role || '');

  if (!user) {
    return <div className={styles.error}>მომხმარებელი არ არის არჩეული</div>;
  }

  const handleEditRoleClick = () => {
    setIsEditingRole(true);
  };

  const handleSaveRole = () => {
    // ახალი როლის შენახვა
    if (user) {
      onSaveRole(user.id, newRole); // მოწოდებული ფუნქცია
    }
    setIsEditingRole(false);
  };

  const handleRoleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewRole(e.target.value);
  };

  return (
    <section className={styles.parent}>
      <div className={styles.parentflex}>
        <div className={styles.roleDetails}>
          <h1 className={styles.h2}>{user.name}</h1>
          <strong className={styles.strong}>სრული სახელი:</strong>
          <p className={styles.p}>{user.fullname}</p>
          <hr />
          <strong className={styles.strong}>მეილი:</strong>
          {user.email && <p className={styles.p}> {user.email}</p>}
          <hr />
          <strong className={styles.strong}>ნომერი:</strong>
          {user.number && <p className={styles.p}> {user.number}</p>}
          <hr />
          <strong className={styles.strong}>როლი:</strong>
          {isEditingRole ? (
            <>
              <div className={styles.input}>
                <input
                  type="text"
                  value={newRole}
                  onChange={handleRoleChange}
                  className={styles.roleInput}
                />
                <button onClick={handleSaveRole} className={styles.saveButton}>შენახვა</button>
              </div>
            </>
          ) : (
            <>
              <p className={styles.p}>{newRole}</p>
              <hr />
            </>
          )}
        </div>

        <div className={styles.action}>
          <h1 className={styles.h1text}>ადმინისტრატორის ქმედებები</h1>
          <div>
            <h3 className={styles.h3text} onClick={handleEditRoleClick}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M13.3153 0H2.68475C1.97279 0.000287483 1.29009 0.283236 0.786661 0.786661C0.283236 1.29009 0.000287483 1.97279 0 2.68475V13.3153C0.000287483 14.0272 0.283236 14.7099 0.786661 15.2133C1.29009 15.7168 1.97279 15.9997 2.68475 16H13.3153C14.0272 15.9997 14.7099 15.7168 15.2133 15.2133C15.7168 14.7099 15.9997 14.0272 16 13.3153V2.68475C15.9997 1.97279 15.7168 1.29009 15.2133 0.786661C14.7099 0.283236 14.0272 0.000287483 13.3153 0ZM12.6047 6.02847L6.21397 12.4193C6.08538 12.5482 5.92228 12.6373 5.74427 12.6758L4.2099 13.0094C4.05457 13.0431 3.89325 13.0374 3.74073 12.9926C3.58821 12.9478 3.44939 12.8654 3.33699 12.753C3.22459 12.6406 3.14222 12.5018 3.09743 12.3493C3.05265 12.1968 3.04689 12.0355 3.08068 11.8801L3.41424 10.3458C3.45294 10.168 3.542 10.0051 3.67078 9.87661L10.061 3.48583C10.1491 3.39762 10.2537 3.32764 10.3689 3.27989C10.4841 3.23215 10.6075 3.20757 10.7322 3.20757C10.8569 3.20757 10.9803 3.23215 11.0955 3.27989C11.2107 3.32764 11.3153 3.39762 11.4034 3.48583L12.6047 4.6861C12.6929 4.77424 12.7628 4.87888 12.8105 4.99404C12.8582 5.1092 12.8828 5.23264 12.8828 5.35729C12.8828 5.48194 12.8582 5.60537 12.8105 5.72054C12.7628 5.8357 12.6929 5.94034 12.6047 6.02847Z" fill="white"/>
              </svg>
              როლის რედაქტირება
            </h3>
            <h3 className={styles.h3text}>
              <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 19 19" fill="none">
                <path fillRule="evenodd" clipRule="evenodd" d="M9.5 1.1875C7.29539 1.1875 5.18107 2.06328 3.62217 3.62217C2.06328 5.18107 1.1875 7.29539 1.1875 9.5C1.1875 11.7046 2.06328 13.8189 3.62217 15.3778C5.18107 16.9367 7.29539 17.8125 9.5 17.8125C11.7046 17.8125 13.8189 16.9367 15.3778 15.3778C16.9367 13.8189 17.8125 11.7046 17.8125 9.5C17.8125 7.29539 16.9367 5.18107 15.3778 3.62217C13.8189 2.06328 11.7046 1.1875 9.5 1.1875ZM4.75 8.90625V10.0938H14.25V8.90625H4.75Z" fill="white"/>
              </svg>
              მომხმარებლის დეაქტივაცია
            </h3>
            <h3 className={styles.h3text}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M7 21C6.45 21 5.97933 20.8043 5.588 20.413C5.19667 20.0217 5.00067 19.5507 5 19V6H4V4H9V3H15V4H20V6H19V19C19 19.55 18.8043 20.021 18.413 20.413C18.0217 20.805 17.5507 21.0007 17 21H7ZM9 17H11V8H9V17ZM13 17H15V8H13V17Z" fill="white"/>
              </svg>
              მომხმარებლის წაშლა
            </h3>
          </div>
        </div>
      </div>

      <div className={styles.history}>
        <h1 className={styles.h2I}>ისტორია:</h1>
        {user.history && <p className={styles.pH}> {user.history}</p>}
      </div>
    
    </section>
  );
}
