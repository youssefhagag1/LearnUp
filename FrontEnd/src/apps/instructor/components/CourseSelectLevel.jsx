import React from "react";
import styles from "../styles/CourseSelectLevel.module.css";

function CourseSelectLevel({ level, handleChange }) {
  return (
    <div className={styles.selectLevel}>
      <label className="mb-2">Level</label>

      <select
        name="level"
        value={level || ""}
        onChange={handleChange ? handleChange : undefined}
      >
        <option value="pro">Pro</option>
        <option value="intermediate">Intermediate</option>
        <option value="beginner">Beginner</option>
      </select>
    </div>
  );
}

export default CourseSelectLevel;
