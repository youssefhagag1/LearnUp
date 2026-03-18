import React from 'react'
import styles from "../../assets/styles/Student.module.css";
import { MdOutlineEmail } from "react-icons/md";
import { MdOutlinePhoneEnabled } from "react-icons/md";
import { PiGenderNeuterBold } from "react-icons/pi";
import progressBar from '../utils/progressBar';
function Student({info}) {
    if (!info)
        return (
            <div className={styles.student}>
                <div>
                <div className="d-flex align-items-center gap-3">
                    <div className={styles.skeletonAvatar}></div>
                    <div>
                    <div className={styles.skeletonTitle}></div>
                    <div className={styles.skeletonText}></div>
                    </div>
                </div>
        
                <div className="mt-3">
                    <div className={styles.skeletonHeading}></div>
                    <div className={styles.skeletonParagraph}></div>
                    <div className={styles.skeletonParagraph}></div>
                </div>
        
                <div className="mt-3">
                    <div className={styles.skeletonHeading}></div>
        
                    <div className={styles.skeletonLine}></div>
                    <div className={styles.skeletonLine}></div>
                    <div className={styles.skeletonLine}></div>
                </div>
        
                <div className="mt-3">
                    <div className={styles.skeletonHeading}></div>
        
                    <div className={styles.skeletonTable}></div>
                    <div className={styles.skeletonTable}></div>
                    <div className={styles.skeletonTable}></div>
                </div>
                </div>
            </div>
        );
        return (
        <div className={styles.student}>
            <div>
            <div className='d-flex align-items-center gap-3'>
                <img src={info.student.avatar} alt="" />
                <div>
                    <h3 className='mb-0'>{info.student.full_name}</h3>
                    <span>{new Date(info.student.createdAt).toDateString()}</span>
                </div>
            </div>
            <div className='mt-3'>
                <h5>BIO</h5>
                <p className='mt-2'>{info.student.bio}</p>
            </div>
            <div className='mt-3 d-flex flex-column gap-2'>
                <h5>ABOUT</h5>
                <div className='d-flex gap-3 align-items-center'>
                    <MdOutlineEmail />
                    <p className='mb-0 pb-0'><a className='text-dark text-decoration-underline' href={`mailto:${info.student.email}`}> {info.student.email}</a></p>
                </div>
                {
                    info.student.phone && <div className='d-flex gap-3 align-items-center'>
                                                <MdOutlinePhoneEnabled />
                                                <p className='mb-0 pb-0'>{info.student.phone}</p>
                                            </div>
                }
                <div className='d-flex gap-3 align-items-center'>
                    <PiGenderNeuterBold />
                    <p className='mb-0 pb-0 text-capitalize'>{info.student.gender}</p>
                </div>
            </div>
            <div className='mt-3'>
                <h5 className='mb-3'>COURSES</h5>
                <div className={styles.courses}>
                    <table className={`table ${styles.table}`}>
                    <tr>
                        <td>#</td>
                        <td>Course</td>
                        <td>Enrolled At</td>
                        <td>Progress</td>
                    </tr>
                    {
                        info.courses.map((course , index) => (
                            <tr>
                                <td>{index + 1}</td>
                                <td>{course.course.title}</td>
                                <td>{new Date(course.enrolledAt).toDateString()}</td>
                                <td>
                                    {progressBar(course.progress)}
                                </td>
                            </tr>
                        ))
                    }
                </table>
                </div>
            </div>
            </div>
        </div>
        )
}

export default Student
