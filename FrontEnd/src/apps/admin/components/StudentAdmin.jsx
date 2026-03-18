import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getStudentInfo } from '../../../rtk/slices/student-slice';
import { useParams } from 'react-router-dom';
import Student from '../../../shared/pages/Student';

function StudentAdmin() {
    const {info} = useSelector(state => state.student);
    const dispatch = useDispatch();
    const {id} = useParams();
    useEffect(() => {
        dispatch(getStudentInfo(id))
    } , [dispatch, id])
    if(!info) return <h2>Loading...</h2>

    if(Object.keys(info).length === 0){
      return <p className='text-muted p-4 mb-0'>No student data found.</p>
    }
  return (
    <>
      <Student info={info} />
    </>
   )
}

export default StudentAdmin