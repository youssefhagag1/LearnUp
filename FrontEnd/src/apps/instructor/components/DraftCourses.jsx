import React from 'react'
import { useSelector } from 'react-redux';
import CoursesTable from './CoursesTable';

function DraftCourses() {
    const {courses  ,loading , error} = useSelector(state => state.instructor);
  return (
    <div>
      <CoursesTable courses={courses.draft}/>
    </div>
  )
}

export default DraftCourses