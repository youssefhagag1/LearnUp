import React from 'react'

function AuthInput({type , placeholder , name , handleChange}) {
  return (
    <input type={type} placeholder={placeholder} name={name} onChange={handleChange} />
  )
}

export default AuthInput
