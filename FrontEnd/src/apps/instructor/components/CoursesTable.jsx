import React from 'react'
import { MdMovieEdit } from "react-icons/md";
import { MdDeleteOutline } from "react-icons/md";
import Swal from 'sweetalert2'
import { deleteCourse } from '../../../rtk/slices/courses-slice';
import styles from "../styles/CoursesTable.module.css"
import { SlSocialDropbox } from 'react-icons/sl';
import { useDispatch } from 'react-redux';
import { getCourses } from '../../../rtk/slices/instructor-slice';
import AddButton from './AddButton';
import { Link } from 'react-router-dom';
function CoursesTable({courses}) {
  const dispatch = useDispatch()
  const handleDeleteCourse = async (id) => {
   await Swal.fire({
     title: "Are you sure?",
     text: "You won't be able to revert this!",
     icon: "warning",
     showCancelButton: true,
     cancelButtonColor: "#d33",
     confirmButtonText: "Yes, delete it!",
     showLoaderOnConfirm: true,   
     allowOutsideClick: () => !Swal.isLoading(),
  
     preConfirm: async () => {
       try {
         const status = await dispatch(deleteCourse({ id })).unwrap();
  
         if (status === "success") {
           await dispatch(getCourses()).unwrap();
           Swal.fire({
             title: "Deleted!",
             text: "Your Course has been deleted.",
             icon: "success"
           });
         }
       } catch (err) {
         Swal.showValidationMessage(
           err?.message || "Something went wrong"
         );
       }
     }
   });
  
  };
  return (
    <div className={styles.courses}>
      {
              courses.length === 0 ?
              (<div className={`${styles.empty} flex-column gap-4 d-flex justify-content-center align-items-center`}>
                <SlSocialDropbox size={32}/>
                <AddButton/>
              </div>)
              :
              (<div >
                <table className='table'>
                    <tr >
                    <td>#</td>
                    <td>Course</td>
                    <td>Category</td>
                    <td>rate</td>
                    <td>students</td>
                    <td className='bg-success text-white'>Edit</td>
                    <td className='bg-danger text-white'>Delete</td>
                  </tr>
                    {
                    courses.map(course => (
                      <tr>
                        <td>
                          <Link to={`/instructor/courses/${course.id}`}><img className='img-fluid' src={course.introduction.poster} alt="" /></Link>
                        </td>
                        <td>
                          <Link  to={`/instructor/courses/${course.id}`} className='text-decoration-none'>{course.title}</Link>
                        </td>
                        <td>{course.category}</td>
                        <td>{course.rate}</td>
                        <td>{course.numStudents}</td>
                        <td><Link to={`/instructor/courses/${course.id}/edit`} className='border-0'><MdMovieEdit className='text-success' /></Link></td>
                        <td><button className='border-0' onClick={() => handleDeleteCourse(course.id)}><MdDeleteOutline className='text-danger'/></button></td>
                      </tr>
                    ))
                  }
                </table>
              </div>)
            }
    </div>
  )
}

export default CoursesTable
