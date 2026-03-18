import React from 'react'
import style from "../../assets/styles/AuthAction.module.css"
function AuthAction({text , action}) {
  return (
    <button type='button' onClick={action} className={`d-block px-4 py-2 w-100 border-0 mt-3 text-capitalize rounded-1 text-white ${style.btn}`}>{text}</button>
  )
}

export default AuthAction
