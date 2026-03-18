import React, { useEffect } from "react";
import CourseHeader from "../../../shared/components/CourseHeader";
import CourseBody from "../components/CourseBody";
import { useParams} from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchPublicCourse, studentCourse } from "../../../rtk/slices/courses-slice";
import Spinner from "../../../shared/components/Spinner";
import { studentIsEnroll } from "../../../rtk/slices/enrollment-slice";

function CourseDetails() {
  const { id } = useParams();
  const { course, loading } = useSelector(state => state.courses);
  const {enrolled} = useSelector(state => state.enrollment);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(studentIsEnroll({id}))
  } , [id , dispatch])

  

  useEffect(() => {
    if(enrolled === true){
      console.log(enrolled)
      dispatch(studentCourse({id}))
    }else if(enrolled === false){
      console.log(enrolled)
      dispatch(fetchPublicCourse({id}))
    }
  } , [enrolled , dispatch])




 
  if (!course) {
    return (
      <div className="spinner">
        <Spinner />
      </div>
    );
  }
  return (
    <div>
      <CourseHeader course={course} />
      <CourseBody course={course} />
    </div>
  );
}

export default CourseDetails;
