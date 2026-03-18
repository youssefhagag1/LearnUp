import React from 'react'
import Heading from './Heading'
import CourseChapters from "./CourseChapters"
import { useSelector } from 'react-redux'

function Circullum() {
  const {course, loading} = useSelector(state => state.courses);
  if(!course ||loading) return <div>...loading</div>
  return (
    <div className={' p-4 rounded-2 bg-white'}>
      <Heading text={"Course Circullum"}/>
      <CourseChapters circullum={course.chapters}/>
    </div>
  )
}

export default Circullum
