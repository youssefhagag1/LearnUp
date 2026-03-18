import React from 'react'
import MainBtnStyles from '../../assets/styles/MainBtn.module.css'
import { Link } from 'react-router-dom'
function MainBtn({text , rounded , path  ,width}) {
  return (
    <Link to={path} className={`text-capitalize w-${width} ${MainBtnStyles.mainBtn} ${rounded ? 'rounded-pill px-4 py-2' : ' rounded'} `}>
        {text}
    </Link>
  )
}

export default MainBtn
