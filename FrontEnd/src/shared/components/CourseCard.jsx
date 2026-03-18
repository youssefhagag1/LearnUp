import React from 'react'
import styles from "../../assets/styles/CourseCard.module.css"
import Rate from './Rate';
import { BsBarChart } from 'react-icons/bs';
import { FiUsers } from "react-icons/fi";
import SecondaryBtn from './SecondaryBtn';
import MainBtn from './MainBtn';
function CourseCard({course , path}) {
  return (
    <div className={`${styles.courseCard} bg-white`}>
      <img src={course.poster} alt={course.title} className={`rounded-top-1 mb-1 ${styles.poster}`} />
        <div className={styles.info}>
                <div className='d-flex justify-content-between mb-2'>
                    <h5 className={`${styles.title} m-0`}>{course.title}</h5>
                    <Rate rate={course.rate}/>
                </div>
                    <div className={styles.description}>
                        {course.description.length > 50 ? course.description.slice(0, 50) + "..." : course.description}
                    </div>
                    <div className='d-flex my-3 justify-content-between'>
                        <span>{course.price=== 0 ? "Free" : `$${course.price}`}</span>
                        {course.off > 0 && <span className="text-muted">{course.off}% off</span>}
                    </div>
                    <div className='d-flex mb-3  justify-content-between align-items-baseline'>
                        <div className="d-flex gap-2 align-items-center">
                            <BsBarChart />
                            <span className='text-capitalize'>{course.level}</span>
                        </div>
                        <div className="d-flex  gap-2 align-items-center">
                            <FiUsers />
                            <span>{course.studentsCount} Students</span>
                        </div>
                    </div>
                    <MainBtn width={100} rounded={true} text="view details" path={`${path}/${course.id}`} />
            </div>

    </div>
  )
}

export default CourseCard
