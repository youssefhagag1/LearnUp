import React from 'react'
import { Link } from 'react-router-dom'
import SecondaryBtnStyles from "../../assets/styles/SecondaryBtn.module.css";
function SecondaryBtn({text , rounded , path , full}) {
  return (
    <Link to={path} className={`text-capitalize ${SecondaryBtnStyles.secondaryBtn} ${rounded ? 'rounded-pill px-4 py-2' : ' rounded'} ${full ? 'w-100' : '' } `}>
      {text}
    </Link>
  )
}

export default SecondaryBtn
