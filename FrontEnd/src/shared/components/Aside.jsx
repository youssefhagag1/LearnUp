import React, { useEffect, useState } from 'react'
import styles from  "../../assets/styles/Aside.module.css"
import { NavLink } from 'react-router-dom'
import { Placeholder } from 'react-bootstrap'
import { useSelector } from 'react-redux'
import { MdDashboard } from 'react-icons/md'
import { CiLogout } from 'react-icons/ci'
import { logout } from '../../rtk/slices/auth-slice'
import { useDispatch } from 'react-redux'
import Cookies from 'js-cookie'
import { useNavigate } from 'react-router-dom'
const activeNavLink = ({isActive}) => ({
    backgroundColor : isActive ? "color-mix(in srgb, var(--maincolor), transparent 90%)" : "",
    color : isActive ? "var(--maincolor)": ""
  })
  
  function Aside({ links }) {
      const {user} = useSelector(state => state.profile);
      const [smallScreens , setSmallScreens] = useState(false);
        const dispatch = useDispatch();
        const navigate = useNavigate();
    useEffect(() =>{
        function isSmallScreen(){
            if(window.innerWidth < 992){
                setSmallScreens(true)
            }
            window.addEventListener("resize" , _ => {
                if(window.innerWidth < 992){
                    setSmallScreens(true)
                }else{
                    setSmallScreens(false)
                }
            })
        }
        isSmallScreen();
        return () => isSmallScreen();
    } , [])
          const handleLogout = _ => { 
            dispatch(logout()).unwrap().then(() => {
                Cookies.remove("token")
                navigate("/admin/login") 
            })
        }
    
  return (
    <aside className={styles.aside}>
      {
        smallScreens ?
        ( <div className={styles.small}>
            <NavLink to={"profile"}>
                <div>
                    {
                        user ? <img src={user.avatar} alt="avatar" /> : <Placeholder xs={12} className={styles.imgSkeleton} bg='primary'/>
                    }
                </div>
            </NavLink>
            <NavLink to={"."} style={activeNavLink}  end>
                <MdDashboard />
            </NavLink>
            {
            links.map(link => (
                <NavLink to={link.path} style={activeNavLink}  key={link.name}>
                    {link.icon}
                </NavLink>
            ))
            }
            </div> ) :
            (
            <div>
                <NavLink to={"profile"} style={activeNavLink} className="mb-3 border-bottom">
                    {
                        user ? (<div className='d-flex align-items-center justify-content-between'>
                        <img src={user.avatar} alt="avatar" />
                        <h5 className='m-0'>{user.full_name}</h5>
                    </div>) : (<div className='d-flex justify-content-between align-items-center gap-4'>
                        <Placeholder className="mb-0 " as="p"  animation="glow">
                            <Placeholder  className={styles.imgSkeleton} bg='primary'/>
                        </Placeholder>
                        <Placeholder className="mb-0 ms-2" as="p" xs={12} animation="glow">
                        <Placeholder xs={8} bg='primary'/>
                        </Placeholder>
                    </div>)
                    }
                </NavLink>
                <NavLink to={"."} style={activeNavLink}  end>
                    <MdDashboard />
                    <span>Dashboard</span>
                </NavLink>
                {
                links.map(link => (
                    <NavLink to={link.path} style={activeNavLink}  key={link.name}> 
                        {link.icon}
                        <span>{link.name}</span>
                    </NavLink>
                ))
                }
                <div className={styles.logout} onClick={handleLogout}>
                                    <CiLogout />
                                    <span>logout</span>
                                </div>
            </div>
            )
        }
    </aside>
  )
}

export default Aside
