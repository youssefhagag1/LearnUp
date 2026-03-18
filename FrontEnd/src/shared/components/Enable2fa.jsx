import React, { useEffect, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { enable2FA } from '../../rtk/slices/2fa-slice'
import MainBtn from "../../shared/components/MainBtn"
import styles from "../../assets/styles/Enable2fa.module.css"
import { useNavigate } from 'react-router-dom'
function Enable2fa() {
    const navigate  = useNavigate()
    const qrCodeRef = useRef(null)
    const {qrCode} = useSelector(state => state.twoFactor)
    const dispatch = useDispatch()
    useEffect(() => {
        qrCodeRef.current.scrollIntoView({
            behavior : "smooth",
            block : "end",
        })
        dispatch(enable2FA())
    } , [])
    useEffect(() => {
        if(qrCode) console.log(qrCode)
    } , [qrCode])
  return (
    <div ref={qrCodeRef} className={`${styles.twoFactor}  d-flex justify-content-center align-items-center`}>
      
        <ul className='text-muted mb-0 text-capitalize'>
            <li>scan QR Code</li>
            <li>Open Auth App</li>
            <li>Click Verify </li>
            <li>Enter Auth Key</li>
        </ul>
        <div className='shadow px-4 py-4 rounded'>
            <div>
                <img src={qrCode}  alt=""  className='img-fluid'/>
            </div>
            <div className='text-end align-self-end' onClick={() => navigate("/verify2fa")}>
                <MainBtn text={"verify"} width={100}/>
            </div>
        </div>
    </div>
  )
}

export default Enable2fa
