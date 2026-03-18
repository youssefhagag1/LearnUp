import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getStudentInfo } from '../../../rtk/slices/instructor-slice';
import { useParams } from 'react-router-dom';
import Student from '../../../shared/pages/Student';

function StudentIns() {
    const {info} = useSelector(state => state.instructor);
    const dispatch = useDispatch();
    const {id} = useParams();
    useEffect(() => {
        dispatch(getStudentInfo(id))
    } , [])
  return (
    <>
      <Student info={info} />
    </>
   )
}

export default StudentIns
