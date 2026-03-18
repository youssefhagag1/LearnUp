import React, { use, useEffect, useRef, useState } from 'react'
import MainTitle from './../../../shared/components/MainTitle';
import styles from "../styles/lectureForm.module.css"
import { MdFileUpload } from "react-icons/md";
import { useDispatch, useSelector } from 'react-redux';
import { addLecture, updateLecture } from '../../../rtk/slices/lecture-slice';
import Swal from 'sweetalert2'
import { useParams } from 'react-router-dom';
import { getChapter } from '../../../rtk/slices/chapters-slice';
import { Spinner } from 'react-bootstrap';


function LectureForm({mode , lectureId , title :intialTitle , url , onHide}) {
  const [video , setVideo] = useState(url || "Select Video");
  const [title , setTitle] = useState(intialTitle || "");
  const videoRef = useRef();
  const formRef = useRef();
  const {lecture , loading , error} = useSelector(state => state.lectures);
  const {chapterId : id} = useParams();
  const dispatch = useDispatch();
  useEffect(() => {
    if(mode === "edit" && lectureId) {
      setVideo(url);
    }
  },[url])
  const handleSubmit =  (e) => {
    e.preventDefault();
    
    if(title.trim() === "") {
      Swal.fire({
        title: "Please Enter Lecture Title",
        icon: "error",
        draggable: true
      });
      return;
    }
    if(video === "Select Video") {
      Swal.fire({
        title: "Please Upload Lecture Video",
        icon: "error",
        draggable: true
      });
      return;
    }
    const formData = new FormData();
    formData.append("title" , title);
    formData.append("video" , videoRef.current.files[0]);
    if(mode === "add") {
      formData.append("id" , id)
      dispatch(addLecture(formData)).unwrap()
      .then(async () => {
        await dispatch(getChapter({id})).unwrap();
        formRef.current.reset();
        setVideo("Select Video");
      }).then(() => {
        Swal.fire({
          title: "Lecture Added Successfully",
          icon: "success",
          draggable: true
        }).then((result) => {
          if(result.isConfirmed) {
            onHide();
          }
        })
      })
    }else {
      if((!videoRef.current.files[0] && !title) || (video === url && title === intialTitle)) {
        Swal.fire({
          title: "Please Select Video or Enter Title",
          icon: "error",
          draggable: true
        })
        return;
      }
      dispatch(updateLecture({id : lectureId , data : formData})).unwrap()
        .then(async () => {
          await dispatch(getChapter({id})).unwrap();
          formRef.current.reset();
        }).then(() => {
        Swal.fire({
          title: "Lecture Updated Successfully",
          icon: "success",
          draggable: true
        }).then((result) => {
          if(result.isConfirmed) {
            onHide();
          }
        })
      })
    }
  }

  return (
    <div className={styles.lectureForm}>
      <MainTitle title={mode === "add" ? "Add New Lecture" : "Edit Lecture"} left={true}/>
      <form onSubmit={handleSubmit} ref={formRef}>
       <div>
         <div>
          <label htmlFor="title">Title</label>
          <input type="text" id="title" name='title' value={title}  placeholder='Enter Title' onChange={e => setTitle(e.target.value)}/>
        </div>
        <div>
          <label htmlFor="video">Video</label>
          <input type="file" id="video" name='video' className='d-none' ref={videoRef} onChange={(e) => setVideo(e.target.files[0].name)}/>
          <div className='d-flex gap-2 flex-wrap align-items-center'>
            <button type='button' onClick={() => videoRef.current.click()}>Upload Video</button>
            <span className={styles.videoName}>{video}</span>
          </div>
        </div>
       </div>
        <button type="submit" className={`d-flex gap-2 align-items-center ${styles.submitBtn}`}>
          {
            loading ?
             <Spinner size="sm"/>
            :
            <>
              <span>{mode === "add" ? "Add Lecture" : "Update Lecture"}</span>
              <MdFileUpload size={18}/>
            </>
          }
        </button>
      </form>
    </div>
  )

}

export default LectureForm
