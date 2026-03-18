import React from 'react'
import { useSelector } from 'react-redux';
import CoursesTable from './CoursesTable';

function PublishedCourses() {
    const {courses  ,loading , error} = useSelector(state => state.instructor);
  return (
    <div>
      <CoursesTable courses={courses.published}/>
    </div>
  )
}

export default PublishedCourses
