import React from 'react'

function RadioGroup({filter , setFilter , name , value}) {
  return (
    <div>
            <input type="radio" name={name} value={value} onChange={(e) => setFilter({...filter , [name] : e.target.value})} />
            <label htmlFor="">{value}</label>
    </div>
  )
}

export default RadioGroup
