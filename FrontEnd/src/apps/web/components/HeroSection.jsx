import React from 'react'
import { Container } from 'react-bootstrap'
import HeroSectionStyles from '..//styles/HeroSection.module.css'
import MainBtn from '../../../shared/components/MainBtn'
import SecondaryBtn from '../../../shared/components/SecondaryBtn'
import heroImage from '../../../assets/images/heroImage.png';
import { Image } from 'react-bootstrap';
import { FaBookOpen } from "react-icons/fa";
import { HiOutlineUsers } from "react-icons/hi2";
import { IoShieldCheckmark } from "react-icons/io5";
import avatar1 from '../../../assets/images/avatar1.jpg';
import avatar2 from '../../../assets/images/avatar2.jpg';
import avatar3 from '../../../assets/images/avatar3.jpg';
import avatar4 from '../../../assets/images/avatar4.jpg';
import avatar5 from '../../../assets/images/avatar5.jpg';
import avatar6 from '../../../assets/images/avatar6.jpg';
import Rose from '../../../shared/components/Rose'
import Cookies from "js-cookie";
function HeroSection() {
    const token = Cookies.get("token");
  return (
      <div className={HeroSectionStyles.heroSection}>
            <Container >
                <div className='d-flex flex-column flex-lg-row justify-content-between align-items-center'>
                    <div className={HeroSectionStyles.heroText}>
                        <div className='d-flex align-items-center mx-auto mx-lg-0 justify-contact-lg-between gap-3 border py-2 px-3 rounded-pill'>
                            <span className='px-3 py-1 rounded-pill'>New</span>
                            <p className='mb-0'>Empower Your Learning Journey</p>
                        </div>
                        <div className='lh-sm my-4 text-center text-lg-start'>
                            <p className='mb-1' >The #1 Place to Learn, Grow, and Succeed</p>
                            <p className='mb-1'>Real-world projects and certifications to take your learning further with LearnUp Learning Platform.</p>
                        </div>
                        <ul className={`${HeroSectionStyles.heroFeatures} d-none d-lg-block `}>
                            <li className='d-flex gap-2 align-items-center '>
                                <Rose/>
                                <span>World's Best Instructors</span>
                            </li>
                            <li className='d-flex gap-2 align-items-center'>
                                <Rose/>
                                <span>World's Best Instructors</span>
                            </li>
                            <li className='d-flex gap-2 align-items-center'>
                                <Rose/>
                                <span>Skill-Based Traning</span>
                            </li>
                        </ul>
                        {
                            !token ? <div className='d-flex gap-2 justify-content-center justify-content-lg-start my-4'>
                                        <MainBtn text="Join For Free" path="/register"/>
                                        <SecondaryBtn text="Browse Our Courses" path="/courses"/>
                                    </div> : 
                                    <div>
                                        <MainBtn text="Browse Our Courses" path="/courses"/>
                                    </div>
                        }
                    </div>
                    <div className={HeroSectionStyles.heroImage}>
                        <div className={HeroSectionStyles.programInfo}>
                            <div>
                                <FaBookOpen />
                                <span>200+ Programes</span>
                            </div>
                            <div>
                                <HiOutlineUsers className='text-info'/>
                                <span>80+ Expert Instructors</span>
                            </div>
                            <div>
                                <IoShieldCheckmark />
                                <span>Certified Learning</span>
                            </div>
                        </div>
                        <Image src={heroImage} alt="Hero Image" fluid />
                        <div className={`${HeroSectionStyles.studentInfo} shadow   rounded-4 p-3`}>
                            <span className='d-block fw-bold fs-4'>75k+</span>
                            <span>Students Enrolled with us</span>
                            <div className='d-flex'>
                                <Image src={avatar1} alt="Avatar 1" roundedCircle />
                                <Image src={avatar2} alt="Avatar 2" roundedCircle />
                                <Image src={avatar3} alt="Avatar 3" roundedCircle />
                                <Image src={avatar4} alt="Avatar 4" roundedCircle />
                                <Image src={avatar5} alt="Avatar 5" roundedCircle />
                                <Image src={avatar6} alt="Avatar 6" roundedCircle />
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
      </div>
  )
}

export default HeroSection
