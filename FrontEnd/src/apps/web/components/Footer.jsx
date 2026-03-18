import React from 'react'
import FooterStyles from '../styles/Footer.module.css';
import { Container } from 'react-bootstrap';
import MainIcon from '../../../shared/components/MainIcon';
import { FiPhone } from "react-icons/fi";
import { MdOutlineEmail } from "react-icons/md";
import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
function Footer() {
    const location = useLocation();
    const { data } = useSelector(state => state.courses);
    const {highestRatedInstructors : instructors} = useSelector(state => state.instructor);
    const {reviews} = useSelector(state => state.review);
    const {trending : blogs  } = useSelector((state) => state.blogs);
    if(location.pathname === "/login" || location.pathname === "/register" || location.pathname === "/verify2fa") return null;
    if( location.pathname === "/" && (!data || !instructors || !reviews || !blogs)) return null
  return (
    <footer >
      <Container>
        <div className='row g-4'>
            <div className='col-lg-3 col-md-6 d-flex flex-column gap-4'>
                <MainIcon invert={true}/>
                <p className={FooterStyles.address}>4967 Sardis Sta, Victoria 8007, Montreal United State</p>
                <div className={FooterStyles.phone}>
                    <span className='d-flex justify-content-center align-items-center rounded-circle'><FiPhone/></span>
                    <span className=' text-capitalize'>+1 246-345-0695</span>
                </div>
                <div  className={FooterStyles.email}>
                    <span className='d-flex justify-content-center align-items-center rounded-circle'><MdOutlineEmail/></span>
                    <span className=' text-capitalize'>support@learnup.com</span>
                </div>
            </div>
            <div className='col-lg-3 col-md-6'>
                <h6 className='mb-5 text-white fw-bold'>Navigations</h6>
                <ul className={FooterStyles.ul}>
                    <li><Link className='text-decoration-none'>About Us</Link></li>
                    <li><Link className='text-decoration-none'>Courses</Link></li>
                    <li><Link className='text-decoration-none'>Blogs</Link></li>
                    <li><Link className='text-decoration-none'>Become a Tutor</Link></li>
                    <li><Link className='text-decoration-none'>Sign In</Link></li>
                </ul>
            </div>
            <div className='col-lg-3 col-md-6'>
                <h6 className='mb-5 text-white fw-bold'>Help & Support</h6>
                <ul className={FooterStyles.ul}>
                    <li><Link className='text-decoration-none'>FAQs</Link></li>
                    <li><Link className='text-decoration-none'>Privacy Policy</Link></li>
                    <li><Link className='text-decoration-none'>Terms & Conditions</Link></li>
                    <li><Link className='text-decoration-none'>Support</Link></li>
                    <li><Link className='text-decoration-none'>Documentation</Link></li>
                </ul>
            </div>
            <div className='col-lg-3 col-md-6'>
                <h6 className='mb-5 text-white fw-bold'>New Categories</h6>
                <ul className={FooterStyles.ul}>
                    <li><Link className='text-decoration-none'>Development</Link></li>
                    <li><Link className='text-decoration-none'>Business</Link></li>
                    <li><Link className='text-decoration-none'>Finance & Accounting</Link></li>
                    <li><Link className='text-decoration-none'>IT & Software</Link></li>
                    <li><Link className='text-decoration-none'>Office Productivity</Link></li>
                </ul>
            </div>
        </div>
      </Container>
      <div className=' border-top py-4 border-secondary'>
        <Container>
                <p className='mb-0 text-white text-center'>&copy; {new Date().getFullYear()} LearnUp. Develop by <a className='text-white'>Youssef Hagag</a></p>

        </Container>
      </div>
    </footer>
  )
}

export default Footer
