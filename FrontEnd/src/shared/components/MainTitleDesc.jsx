import React from 'react'
import MainTitleDescStyles from "../../assets/styles/MainTitleDesc.module.css"
function MainTitleDesc({desc , light}) {
  return (
    <p className={`${MainTitleDescStyles.desc} mt-3 text-center ${light ? MainTitleDescStyles.light : ''}`}>
      {desc}
    </p>
  )
}

export default MainTitleDesc
