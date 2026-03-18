import React from 'react'
import {useSelector } from 'react-redux';
import styles from "../styles/StudentsTable.module.css"
import {Link} from "react-router-dom"
function StudentsTable() {
    const {students} = useSelector(state => state.instructor);
  return (
    <div className={styles.students}>
      <table className='table'>
                    <tr >
                    <td>#</td>
                    <td>Avatar</td>
                    <td>Student</td>
                    <td>Email</td>
                    <td>Courses Count</td>
                  </tr>
                    {
                    students.map((student , index) => (
                      <tr>
                        <td>{index + 1}</td>
                        <td>
                          <Link to={`/instructor/students/${student.id}`}><img className='img-fluid' src={student.avatar} alt="" /></Link>
                        </td>
                        <td>
                          <Link  to={`/instructor/students/${student.id}`} className='text-decoration-none'>{`${student.first_name} ${student.last_name}`}</Link>
                        </td>
                        <td>{student.email}</td>
                        <td>{student.coursesCount}</td>
                      </tr>
                    ))
                  }
                </table>
    </div>
  )
}

export default StudentsTable
