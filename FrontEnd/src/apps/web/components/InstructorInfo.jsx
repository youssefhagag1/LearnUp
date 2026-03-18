import React from 'react'
import { BsCameraReels } from "react-icons/bs";
import { MdOutlineSlowMotionVideo } from "react-icons/md";
import { PiGraduationCapLight } from "react-icons/pi";
import { FaFacebook } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import { FaLinkedin } from "react-icons/fa";
import InstructorInfoStyles from "../styles/InstructorInfo.module.css"
import { Image } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

function InstructorInfo() {
  const {course , loading} = useSelector(state => state.courses);
  if(!course || loading) return <div>....loading</div>
  return (
    <div className={`${InstructorInfoStyles.InstructorInfo} d-flex flex-column flex-md-row gap-4  p-3 align-items-center rounded-2 bg-white`}>
      <div className={InstructorInfoStyles.img}><Link><Image src={course.instructor.avatar} fluid rounded/></Link></div>
      <div>
        <h3 className={`${InstructorInfoStyles.name} mb-0`}>{course.instructor.full_name}</h3>
        <ul className={`d-flex  gap-4 list-unstyled ${InstructorInfoStyles.items}`}>
            <li className='d-flex align-items-center gap-2'>
                <BsCameraReels />
                <span>{course.numCourses} Courses</span>
            </li>
            <li className='d-flex align-items-center gap-2'>
                <PiGraduationCapLight />
                <span className='text-capitalize'>{course.instructor.experience}+ Exp.</span>
            </li>
        </ul>
        <p className={InstructorInfoStyles.bio}>{course.instructor.bio || "loremkdsfjajfl"}</p>
      <ul className={`list-unstyled d-flex gap-3 mt-3 mb-0 ${InstructorInfoStyles.socialMedia}`}>
        <li>
          <a href={course.instructor.facebook}>
            <FaFacebook/>
          </a>
        </li>
        <li>
          <a href={course.instructor.twitter}>
            <BsTwitterX/>
          </a>
        </li>
        <li>
          <a href={course.instructor.linkedin}>
            <FaLinkedin/>
          </a>
        </li>
      </ul>
      </div>
    </div>
  )
}

export default InstructorInfo
