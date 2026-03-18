import React, { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import AsideIns from '../components/AsideIns';
import styles from "../styles/Instructor.module.css"
import { useDispatch } from 'react-redux';
import { fetchProfile } from '../../../rtk/slices/profile-slice';
function Instructor() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchProfile())
  } ,[])
  return (
    <div className={styles.instructor}>
      <div>
        <AsideIns />
      </div>
      <div>
        <Outlet/>
      </div>
    </div>
  )
}

export default Instructor


