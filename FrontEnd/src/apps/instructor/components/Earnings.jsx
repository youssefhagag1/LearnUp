import React, { useEffect } from 'react'
import styles from "../styles/Earnings.module.css"
import { getInstructorEarnings } from '../../../rtk/slices/instructor-slice';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Placeholder, Tab } from 'react-bootstrap';
import TableSkelton from '../../../shared/components/TableSkelton';
function Earnings() {
    const {earnings} = useSelector(state => state.instructor);
    const dispatch = useDispatch();
    useEffect(() => {
      dispatch(getInstructorEarnings())
    } , [])
    if(!earnings) return <div className='my-4'>
        <Placeholder className="mb-4 ms-3" as="p" xs={6} animation="glow">
                               <Placeholder xs={8} bg='primary'/>
                             </Placeholder>
        <TableSkelton theadRows={5} tbodyRows={10}/>
    </div>;
  return (
    <div className={`${styles.earnings} my-4`}>
        <h2 className='mx-3 mb-4'>Total Earnings: ${earnings.totalEarnings}</h2>
      <div >
            <table className='table'>
                          <tr >
                          <td>#</td>
                          <td>Student</td>
                          <td>Course</td>
                          <td>Date</td>
                          <td>Amount</td>
                        </tr>
                          {
                          earnings.details.map((e , index) => (
                            <tr>
                              <td>{index + 1}</td>
                              <td>
                                <Link to={`/instructor/students/${e.student.id}`} className='text-decoration-none'>{`${e.student.first_name} ${e.student.last_name}`}</Link>
                              </td>
                              <td>
                                <Link  to={`/instructor/courses/${e.course.id}`} className='text-decoration-none'>{`${e.course.title}`}</Link>
                              </td>
                              <td>{new Date(e.enrolledAt).toDateString()}</td>
                              <td>${e.course.price.toFixed(2)}</td>
                            </tr>
                          ))
                        }
                      </table>
          </div>
    </div>
  )
}

export default Earnings
