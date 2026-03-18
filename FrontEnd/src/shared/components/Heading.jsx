import React from 'react'
import HeadingStyles from "../../assets/styles/Heading.module.css"
function Heading({text}) {
  return (
    <h4 className={HeadingStyles.heading}>
      {text}
    </h4>
  )
}

export default Heading
