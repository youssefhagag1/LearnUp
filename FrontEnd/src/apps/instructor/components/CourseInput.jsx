import React from "react";
import styles from "../styles/CourseInput.module.css";

function CourseInput({ name, placeholder, value, handleChange }) {
  return (
    <div className={styles.courseInput}>
      <label className="text-capitalize mb-2">{name}</label>

      <input
        type="text"
        name={name}
        value={value || ""}
        placeholder={placeholder}
        onChange={handleChange ? handleChange : value}
      />
    </div>
  );
}

export default CourseInput;

