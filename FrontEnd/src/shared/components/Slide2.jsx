import React from "react";
import styles from "../../assets/styles/Register.module.css";
import GenderSelector from "./GenderSelector";

export default function Slide2({ userData, errors, handleChange, gender, setGender, isInstructor }) {
  return (
    <div>
      <textarea value={userData.bio} placeholder={errors.bio || "Bio"} name="bio" onChange={handleChange} className={errors.bio && styles.error}></textarea>
      {isInstructor ? (
        <input type="text" placeholder={errors.experience || "experience Years"} name="experience" value={userData.experience} onChange={handleChange} className={errors.experience && styles.error} />
      ) : (
        <GenderSelector gender={gender} setGender={setGender} error={errors.gender} />
      )}
    </div>
  );
}
