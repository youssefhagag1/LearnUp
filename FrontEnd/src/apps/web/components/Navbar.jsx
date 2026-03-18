import React, { useEffect } from 'react'
import { useState } from 'react';
import NavberStyles from "../styles/Navbar.module.css";
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import BootstrapNavbar from 'react-bootstrap/Navbar';
import { Link, NavLink, useLocation } from 'react-router-dom';
import activeLink from '../../../shared/utils/activelink';
import MainIcon from '../../../shared/components/MainIcon';
import { FaRegUserCircle } from "react-icons/fa";
import { IoLogInOutline } from "react-icons/io5";
import Offcanvas from 'react-bootstrap/Offcanvas';
import Cookies from "js-cookie";
import { MdOutlineShoppingBag } from "react-icons/md";
import { useSelector } from 'react-redux';
function Navbar() {
    const { data } = useSelector(state => state.courses);
    const {highestRatedInstructors : instructors} = useSelector(state => state.instructor);
    const {reviews} = useSelector(state => state.review);
    const {trending : blogs  } = useSelector((state) => state.blogs);
    const location = useLocation();
    const token = Cookies.get("token");
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    const navbarRef = React.useRef(null);
    useEffect(() => {
        const handleShowNavbar = () => {
            if (window.scrollY > 150) {
                navbarRef.current.classList.add(NavberStyles.fixedNavbar);
            } else {
                navbarRef.current.classList.remove(NavberStyles.fixedNavbar);
            }
        }
        window.addEventListener('scroll', handleShowNavbar);
        return () => {
            window.removeEventListener('scroll', handleShowNavbar);
        }                  
    }, []);
    if(location.pathname === "/login" || location.pathname === "/register" || location.pathname === "/verify2fa") return null;
    if( location.pathname === "/" && (!data || !instructors || !reviews || !blogs)) return null
  return (
    <div ref = {navbarRef} className={NavberStyles.navbarContainer}>
        <BootstrapNavbar expand="lg" className={`${NavberStyles.bottomShadow} d-none d-lg-block`}>
            <Container className='py-2'>
                <MainIcon/>
                <BootstrapNavbar.Toggle aria-controls="basic-navbar-nav" />
                <BootstrapNavbar.Collapse id="basic-navbar-nav">
                <Nav className="me-auto">
                    <NavLink style={activeLink} to="/">Home</NavLink>
                    <NavLink style={activeLink} to="/courses">Courses</NavLink>
                    <NavLink style={activeLink} to="/blogs">Blogs</NavLink>
                    <NavLink style={activeLink} to="/contact">Contact</NavLink>
                </Nav>
                    {
                        
                        
                        token ? (
                            <div className={`${NavberStyles.actions} ms-auto d-flex gap-3`}>
                                <Link to={"/cart"}>
                                    <MdOutlineShoppingBag size={24}/>
                                </Link>
                                <Link to={"/profile"}>
                                    <FaRegUserCircle size={24} />
                                </Link>
                            </div>
                        ) :
                        <div className={`${NavberStyles.getStarted} ms-auto px-3 rounded-pill  py-2 `}>
                            <Link to={"/register"} className='text-white text-decoration-none d-flex gap-2 align-items-center'>
                                <span><IoLogInOutline size={30} /></span>
                                <span>Get Started</span>
                            </Link>
                        </div>
                    }
                </BootstrapNavbar.Collapse>
            </Container>
        </BootstrapNavbar>
        <div className={`${NavberStyles.bottomShadow} d-lg-none`}>
            <Container className='py-3 d-flex justify-content-between align-items-center'>
                <MainIcon/>
                <div>
                     <div onClick={handleShow} className={NavberStyles.hamburger}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                    <Offcanvas  show={show} onHide={handleClose}>
                        <Offcanvas.Header closeButton  className={`${NavberStyles.bottomShadow} navOffcanvasHeader`} >
                        <MainIcon/>
                        </Offcanvas.Header>
                        <Offcanvas.Body className="p-0">
                            <Nav className={`${NavberStyles.offcanvasNav} flex-column`}>
                                <NavLink onClick={handleClose} style={activeLink} to="/">Home</NavLink>
                                <NavLink onClick={handleClose} style={activeLink} to="/courses">Courses</NavLink>
                                <NavLink onClick={handleClose} style={activeLink} to="/blogs">Blogs</NavLink>
                                <NavLink onClick={handleClose} style={activeLink} to="/contact">Contact</NavLink>
                            </Nav>
                        </Offcanvas.Body>
                    </Offcanvas>
                </div>
            </Container>
        </div>
    </div>
    
  );
}

export default Navbar;

