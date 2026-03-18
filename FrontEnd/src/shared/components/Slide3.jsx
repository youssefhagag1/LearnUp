import React from "react";
import styles from "../../assets/styles/Register.module.css";
import GenderSelector from "./GenderSelector";

export default function Slide3({ userData, errors, handleChange, gender, setGender }) {
  return (
    <div>
      <input type="text" value={userData.facebook} placeholder={errors.facebook || "facebook"} name="facebook" onChange={handleChange} className={errors.facebook && styles.error} />
      <input type="text" value={userData.twitter} placeholder={errors.twitter || "Twitter"} name="twitter" onChange={handleChange} className={errors.twitter && styles.error} />
      <input type="text" value={userData.linkedin} placeholder={errors.linkedin || "Linkedin"} name="linkedin" onChange={handleChange} className={errors.linkedin && styles.error} />
      <GenderSelector gender={gender} setGender={setGender} error={errors.gender} />
    </div>
  );
}
