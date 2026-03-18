import React from "react";
import { Col } from "react-bootstrap";
import styles from "../styles/UploadBtn.module.css";

function UploadButton({ name, title, value, setFile, inputRef }) {
  return (
    <Col md={6}>
      <input
        type="file"
        name={name}
        className="d-none"
        ref={inputRef}
        onChange={(e) => {
          if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]); 
          }
        }}
      />

      <div className={styles.upload}>
        <button
          type="button"
          onClick={() => inputRef.current.click()}
        >
          Upload {title}
        </button>
        <span>{value}</span>
      </div>
    </Col>
  );
}

export default UploadButton;
