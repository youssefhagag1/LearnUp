import React from 'react';
import Card from 'react-bootstrap/Card';
import { Image } from 'react-bootstrap';
import { IoVideocamOutline } from "react-icons/io5";
import { BsBarChart } from "react-icons/bs";
import { AiOutlineDollar } from "react-icons/ai";
import { FaStar } from "react-icons/fa";
import { GoArrowRight } from "react-icons/go";
import { Link } from 'react-router-dom';
import CourseCardStyles from "../styles/CourseCard.module.css";

function CourseCard({ course , avatar }) {
  return (
    <Card className={CourseCardStyles.courseCard}>
      <Card.Img variant='top' src={course.introduction?.poster} className={CourseCardStyles.courseImage}/>
      <Card.Body className={`${CourseCardStyles.courseBody} px-0`}>
        <div className='px-3'>
          <p className='text-capitalize mb-0'>{course.title}</p>
          <div className='row g-2 mb-3 mt-2'>
            <div className='col-6 d-flex align-items-center gap-2'>
              <IoVideocamOutline />
              <span>{course.numLectures} Lectures</span>
            </div>
            <div className='col-6 d-flex align-items-center gap-2'>
              <BsBarChart />
              <span className='text-capitalize'>{course.level}</span>
            </div>
            <div className='col-6 d-flex align-items-center gap-2'>
              <AiOutlineDollar />
              <span>{course.price=== 0 ? "Free" : `$${course.price}`}</span>
            </div>
            <div className='col-6 d-flex align-items-center gap-2'>
              <FaStar className='text-warning' />
              <div>
                <span className='me-1'>{course.rate}.00</span>
              </div>
            </div>
          </div>
        </div>

        <div className='pt-3 border-top px-3 d-flex align-items-center justify-content-between'>
          <div className={`d-flex align-items-center gap-2 ${CourseCardStyles.author}`}>
            <Link to={`/instructors/${course.instructor.id}`} className='d-flex align-items-center text-dark gap-2'>
              <Image src={course.instructor?.avatar || avatar} fluid roundedCircle />
              <span>{course.instructor?.first_name}</span>
            </Link>
          </div>
          <Link to={`/courses/${course.id}`} className={CourseCardStyles.link}>
            <span>Show Now</span>
            <GoArrowRight />
          </Link>
        </div>
      </Card.Body>
    </Card>
  );
}

export default CourseCard;  