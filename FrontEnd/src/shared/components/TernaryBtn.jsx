import React from 'react'
import { Link } from 'react-router-dom'
import TernaryBtnStyles from "../../assets/styles/TernaryBtn.module.css"
function TernaryBtn({text , path}) {
  return (
    <Link to={path} className={`text-capitalize mt-5 p-2 mx-3 d-block text-decoration-none mb-4 rounded-pill ${TernaryBtnStyles.ternaryBtn}`}>
      {text}
    </Link>
  )
}

export default TernaryBtn
