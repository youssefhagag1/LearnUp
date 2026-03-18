import React, { useState } from 'react'
import { MdDeleteOutline, MdMovieEdit } from 'react-icons/md'
import {useParams } from 'react-router-dom'
import { deleteLecture } from '../../../rtk/slices/lecture-slice';
import { getChapter } from '../../../rtk/slices/chapters-slice';
import { useDispatch, useSelector } from 'react-redux';
import Swal from 'sweetalert2'
import { TiDropbox } from 'react-icons/ti';
import styles from "../styles/lecturesTable.module.css"
import EditLecture from './EditLecture';
function LecturesTable() {
    const [modalShow, setModalShow] = useState(false);
    const [selectedLecture, setSelectedLecture] = useState(null);
    const { chapter } = useSelector(state => state.chapters);
    const dispatch = useDispatch();
    const { chapterId } = useParams();
    const handleDeleteLecture = async (id) => {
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
           const status = await dispatch(deleteLecture({ id })).unwrap();
           if (status === "success") {
             await dispatch(getChapter({id : chapterId}))
             Swal.fire({
               title: "Deleted!",
               text: "Your Course has been deleted.",
               icon: "success"
             });
           }
         } catch (err) {
           Swal.showValidationMessage(
              err?.message || err?.status || "Something went wrong"
            );
         }
       }
     });
    
    };
    if (!chapter || !chapter.lectures) {
  return null; 
}
  return (
  <div>
    {
        chapter.lectures.length > 0 ? (
            <table className={`table d-table ${styles.table}`}>
                <tr>
                <td>#</td>
                <td>Lecture</td>
                <td className='bg-success text-white'>Edit</td>
                <td className='bg-danger text-white'>Delete</td>
                </tr>
                {chapter?.lectures.map((lecture, index) => (
                <tr key={lecture.id}>
                    <td>{index + 1}</td>
                    <td>{lecture.title}</td>
                    <td><button  className='border-0' onClick={() => {
                      setModalShow(true);
                      setSelectedLecture(lecture);
                    }}><MdMovieEdit className='text-success' /></button></td>
                    <td><button className='border-0' onClick={() => handleDeleteLecture(lecture.id)}><MdDeleteOutline className='text-danger'/></button></td>
                </tr>
                ))}
            </table>
        ) : (<div className={`${styles.empty} flex-column text-muted gap-4 d-flex justify-content-center align-items-center`}>
            <TiDropbox size={80}/>
            <span className='text-capitalize'>No lectures yet.</span>
            </div>)
    }
    <EditLecture show={modalShow} onHide={() => setModalShow(false)} lectureId={selectedLecture?.id} title={selectedLecture?.title} url={selectedLecture?.url} />
  </div>
  )

}
export default LecturesTable
