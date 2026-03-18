import React from 'react'
import CheckbpxStyles from "../styles/Checkbox.module.css"
function Checkbox({title , items , rate}) {
  return (
    <div className={`${CheckbpxStyles.checkbox} border p-3 rounded mt-3`}>
      <h6 className='text-capitalize mb-3'>{title}</h6>
    <form action="">
            {
              items.map(item => (
                <div className="form-check">
                  <input className={`form-check-input ${rate ? "mt-1" : ""}`} type="checkbox" value={item} id={`checkDefault-${item}`}/>
                  <label className="form-check-label text-capitalize ms-1 mb-2" for={`checkDefault-${item}`}>
                    {item}
                  </label>
                </div>
              ))
            }
    </form>
    </div>
  )
}

export default Checkbox
