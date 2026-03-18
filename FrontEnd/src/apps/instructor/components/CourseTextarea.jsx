import React from "react";
import styles from "../styles/CourseTextarea.module.css";

function CourseTextarea({
  name,
  rows,
  placeholder,
  index,
  last,
  value,
  handleChange,
}) {
  return (
    <div className={styles.courseTextarea}>
      <label className="mb-2 text-capitalize">
        {name === "whoShouldEnroll"
          ? "Who Should Enroll"
          : name}
      </label>

      <textarea
        name={name}
        rows={rows || 3}
        value={value || ""}
        placeholder={placeholder}
        onChange={handleChange}
        className={
           index !== last - 1
              ? "d-block"
              : "d-inline"
        }
        required
      />
    </div>
  );
}

export default CourseTextarea;
