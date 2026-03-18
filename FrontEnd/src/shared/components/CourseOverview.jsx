import React from 'react'
import CourseOverviewStyles from "../../assets/styles/CourseOverview.module.css"
import Heading from "./Heading"
import { FaRegCheckCircle } from "react-icons/fa";
import {useSelector } from 'react-redux';


function CourseOverview() {
  const {course , loading} = useSelector(state => state.courses);
  if(!course) return null;
  return (
    <div className={`${CourseOverviewStyles.overview} p-4 rounded-2`}>
      <div className='mb-4'>
        <Heading text={"Course overview"}/>
        {
          course.overview.map(e=> (
            <p>{e}</p>
          ))
        }
      </div>
      <div>
        <Heading text={"Who Should Enroll?"}/>
        <ul className='list-unstyled'>
          {
            course.whoShouldEnroll.map(e=> (
              <li className='d-flex align-items-center gap-2 mb-2'>
                <FaRegCheckCircle />
                <p className='m-0 p-0'>{e}</p>
              </li>
            ))
          }
        </ul>
      </div>
    </div>
  )
}

export default CourseOverview
