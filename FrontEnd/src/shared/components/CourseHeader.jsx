import React from 'react'
import CourseHeaderStyles from "../../assets/styles/CourseHeader.module.css"
import { Container } from 'react-bootstrap';
import { LuTags } from "react-icons/lu";
import { BsCalendarCheck } from "react-icons/bs";
import { BsCameraVideo } from "react-icons/bs";
import { LuUsersRound } from "react-icons/lu";
import Rate from './Rate';

function CourseHeader({course}) {
    const {   introduction: { poster: photo } , level , title , numLectures , numStudents , duration , description , rate} = course;
  return (
    <div className={CourseHeaderStyles.courseHeader} style={{
  backgroundImage: `url(${photo})`,
  backgroundSize: "cover",  
  backgroundPosition: "center", 
  backgroundRepeat: "no-repeat"
}}
>
        <Container className='d-flex flex-column '>
            <div className={`d-flex gap-3 text-capitalize ${CourseHeaderStyles.level}`}>
                <span className={level == "pro" && CourseHeaderStyles.pro}>{level}</span>
            </div>
            <h4 className='text-white mt-3 text-capitalize'>{title}</h4>
            <div className={`d-flex gap-4 flex-wrap text-white my-1 mb-4 ${CourseHeaderStyles.courseInfo}`}>
                <div className='d-flex gap-2 align-items-center'>
                    <BsCalendarCheck />
                    <span>{duration}</span>
                </div>
                <div className='d-flex gap-2 align-items-center'>
                    <BsCameraVideo />
                    <span>{numLectures} lectures</span>
                </div>
                <div className='d-flex gap-2 align-items-center'>
                    <LuUsersRound />
                    <span>{numStudents} Student Enrolled</span>
                </div>
            </div>
            <p className='text-white mb-3'>{description}</p>
            {
                rate > 0 && <div className='d-flex align-items-center gap-2'>
                <Rate rate={rate}/>
                <div className={`text-white ${CourseHeaderStyles.courseRate}`}>
                    <span className='fw-bold'>{rate || 0}</span>
                    <span className='ms-1'>({course.reviwes.length >= 1000 ? (course.reviwes.length / 1000) + "k" : course.reviwes.length })</span>
                </div>
            </div>
            }
        </Container>
    </div>
  )
}

export default CourseHeader
