import React from 'react'
import AuthHeadingStyles from "../../assets/styles/AuthHeading.module.css"
import { Image } from 'react-bootstrap'
import logo from "../../assets/images/icon.png"
function AuthHeading({heading , text}) {
  return (
    <div className={`${AuthHeadingStyles.auth} text-center`}>
      <Image src={logo} fluid/>
      <div>
        <h2>{heading}</h2>
        {
          <h4>{text}</h4> 
        }
      </div>
    </div>
  )
}

export default AuthHeading
