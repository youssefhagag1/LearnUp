import React, { useEffect } from 'react';
import OurCoursesStyles from "../../assets/styles/OurCourses.module.css";
import { Container } from 'react-bootstrap';
import CourseCard from '../../apps/web/components/CourseCard';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import MainTitle from './MainTitle';
import MainTitleDesc from './MainTitleDesc';

function OurCourses({isAdmin}) {

  let { data ,error } = useSelector(state => state.courses);
  return (
    <div className={OurCoursesStyles.ourCourses}>
      <Container>
        {error && <p>{error}</p>}
        {isAdmin ? <MainTitle title="Highest Rated Courses"/> : <MainTitle title="Explore Our Courses"/>}
        {
          isAdmin ? <MainTitleDesc desc="Discover the top-rated courses on LearnUp"/> : <MainTitleDesc desc="Discover a world of knowledge with LearnUp's diverse course offerings."/>
        }
        <div className='row g-3 mt-5'>
          {data.courses.map(course => (
            <Link 
              to={`/courses/${course.id}`} 
              key={course.id} 
              className='col-xl-3 text-decoration-none col-lg-4 col-md-6'
            >
              <CourseCard course={course} />
            </Link>
          ))}
        </div>
      </Container> 
    </div>
  );
}

export default OurCourses;
