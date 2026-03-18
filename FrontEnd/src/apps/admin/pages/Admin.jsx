import React, { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import AsideAdmin from '../components/AsideAdmin';
import styles from "../styles/Admin.module.css"
import { useDispatch} from 'react-redux';
import { fetchProfile } from '../../../rtk/slices/profile-slice';

function Admin() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchProfile())
  } ,[])
  return (
    <div className={styles.admin}>
      <div>
        <AsideAdmin />
      </div>
      <div>
        <Outlet/>
      </div>
    </div>
  )
}

export default Admin

