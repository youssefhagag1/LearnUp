import React from "react";
import styles from "../../assets/styles/Register.module.css";

export default function Slide1({ userData, errors, handleChange }) {
  return (
    <div>
      <div className={styles.name}>
        <input type="text" value={userData.first_name} placeholder={errors.first_name || "first name"} name="first_name" onChange={handleChange} className={errors.first_name && styles.error} />
        <input type="text" value={userData.last_name} placeholder={errors.last_name || "last name"} name="last_name" onChange={handleChange} className={errors.last_name && styles.error} />
      </div>
      <input type="email" value={errors.email ? "" : userData.email} placeholder={errors.email || "email"} name="email" onChange={handleChange} className={errors.email && styles.error} />
      <input type="text" value={userData.phone} placeholder={errors.phone || "phone"} name="phone" onChange={handleChange} className={errors.phone && styles.error} />
      <input type="password" value={userData.password} placeholder={errors.password || "password"} name="password" onChange={handleChange} className={errors.password && styles.error} />
    </div>
  );
}
