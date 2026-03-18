import React from 'react'
import icon from '../../assets/icons/main-icon.svg';
import { Image } from 'react-bootstrap';
import mainIconStyles from '../../assets/styles/MainIcon.module.css';
function MainIcon({invert}) {
  return (
    <div>
        <Image src={icon} alt="Main Icon" className={`${mainIconStyles.icon} ${invert ? mainIconStyles.invert : ''} `} />
    </div>
  )
}

export default MainIcon;
