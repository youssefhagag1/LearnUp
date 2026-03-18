import React, { useEffect } from 'react'
import styles from "../../assets/styles/EnrolledCourses.module.css"
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom';
import TableSkelton from './TableSkelton';
import { VscEmptyWindow } from "react-icons/vsc";

function EnrolledCourses() {
  const {courses ,  loading} = useSelector(state => state.student);
  const navigate = useNavigate();
  const getProgressColor = (progress) => {
  if (progress < 30) return "bg-danger";     
  if (progress < 70) return "bg-warning";    
  return "bg-success";                       
};
  if(loading) return <TableSkelton theadRows={4} tbodyRows={5}/>
  if(!courses) return null;
  return (
    <div>

      {
        courses.length > 0 ? <table className={`table ${styles.table}`}>
        <thead>
            <tr>
              <td>#</td>
              <td>title</td>
              <td>progress</td>
              <td>enroll date</td>
            </tr>
        </thead>
        <tbody>
          {
            courses.map(item => (
              <tr key={item._id} onClick={() => navigate(`/courses/${item.course.id}`)}>
                { console.log(item) }
                <td><img src={item.course.introduction.poster}/></td>
                <td>{item.course.title}</td>
                <td>
                  <div
                    className="progress rounded-pill"
                    role="progressbar"
                    aria-valuenow={item.progress}
                    aria-valuemin="0"
                    aria-valuemax="100"
                  >
                  <div
                  className={`progress-bar px-1 progress-bar-striped progress-bar-animated  ${getProgressColor(item.progress)}`}
                  style={{ width: `${item.progress}%` }}
                >
                  {item.progress}%
                </div>

                  </div>
                </td>

                <td>{new Date(item.enrolledAt).toDateString()}</td>
              </tr>
            ))
          }
        </tbody>
      </table> : 
      <div className={`${styles.empty} d-flex justify-content-center align-items-center`}>
        <button className='bg-transparent border-0' onClick = {() => navigate("/courses")}>
          <VscEmptyWindow size={64}/>
        </button>
      </div>
      }
    </div>
  )
}

export default EnrolledCourses
