import React from 'react'
import { TbRosetteDiscountCheckFilled } from "react-icons/tb";
import RoseStyles from "../../assets/styles/Rose.module.css";
function Rose() {
  return (
    <span className={RoseStyles.roseIcon}>
      <TbRosetteDiscountCheckFilled />
    </span>
  )
}

export default Rose
