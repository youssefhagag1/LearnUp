import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import styles from '../styles/Subscriptions.module.css'
function Subscriptions() {
    const activeNavLink = ({isActive}) => ({
    backgroundColor : isActive ? "var(--maincolor)" : "",
    color : isActive ? "#fff" : "color: color-mix(in srgb, var(--inversecolor), transparent 10%)"
  })
  return (
    <>
    <div className={styles.nav}>
          <div>
            <NavLink end style={activeNavLink} to={"."}>All Subscriptions</NavLink>
            <NavLink style={activeNavLink} to={"publish"}>Publish News</NavLink>
          </div>
    </div>
      <Outlet/>
    </>
  )
}

export default Subscriptions
