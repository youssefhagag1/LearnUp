import React from 'react'
import MainTitleStyles from "../../assets/styles/MainTitle.module.css"
function MainTitle({title , white , left}) {
  return (
    <h3 className={`${MainTitleStyles.mainTitle} ${left ? 'text-left' : 'text-center'} ${white ? 'text-white' : ''}`} >
      {title}
    </h3>
  )
}

export default MainTitle
