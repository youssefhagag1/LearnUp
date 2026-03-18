import React from 'react'
import { useSelector } from 'react-redux';
import CoursesTable from './CoursesTable';

function AllCourses() {
    const {courses  ,loading , error} = useSelector(state => state.instructor);
  return (
    <div>
      <CoursesTable courses={[...courses.published , ...courses.draft]}/>
    </div>
  )
}

export default AllCourses
