import React from "react";
import styles from "../../assets/styles/Register.module.css";

export default function GenderSelector({ gender, setGender, error }) {
  return (
    <div className={`${styles.gender} ${error && styles.error}`}>
      {["male", "female"].map((g) => (
        <button key={g} type="button" className={`${gender === g ? styles.active : ""} text-capitalize`} onClick={() => setGender(g)}>
          {g}
        </button>
      ))}
    </div>
  );
}
