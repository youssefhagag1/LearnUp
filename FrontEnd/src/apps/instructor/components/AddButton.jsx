import React from 'react'
import styles from "../styles/AddButton.module.css"
import { FaPlus } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';

function AddButton() {
    const navigate = useNavigate();
  return (
    <div className={styles.add}>
        <FaPlus />
        <Link to={"add"}>Add new Course</Link>
    </div>
  )
}

export default AddButton
