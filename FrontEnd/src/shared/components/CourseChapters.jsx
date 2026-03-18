import React, { useEffect, useState } from 'react'
import CourseChaptersStyles from "../../assets/styles/CourseChapters.module.css"
import Accordion from 'react-bootstrap/Accordion';
import Video from "./Video"
import { IoEye } from "react-icons/io5";
import { IoIosLock } from "react-icons/io";
import { useDispatch, useSelector } from 'react-redux';
import { studentWatchLecture } from '../../rtk/slices/student-slice';
import { useLocation, useParams} from "react-router-dom";

function CourseChapters({circullum}) {
    const [showVideo, setShowVideo] = useState(false);
    const [selectedVideo, setSelectedVideo] = useState(null);
    const {enrolled } = useSelector(state => state.enrollment);
    const location = useLocation();
    const dispatch = useDispatch();
    return (
        <div>
            <Accordion defaultActiveKey="0">
                {
                    circullum.map(chapter => (
                        <Accordion.Item eventKey={chapter._id} key={chapter._id}>
                            <Accordion.Header>{chapter.title}</Accordion.Header>
                            <Accordion.Body className={CourseChaptersStyles.accordionBody}>
                                {
                                    chapter.lectures.map(lecture => (
                                        <div key={lecture.id} onClick={() => {
                                                if(enrolled){
                                                    if(!lecture.isWatched){
                                                        dispatch(studentWatchLecture({ id: lecture.id }))
                                                    } 
                                                setShowVideo(true);
                                                setSelectedVideo(lecture.url);
                                                } 
                                            }} className={`d-flex align-items-center justify-content-between`}>
                                            <span className='px-4' >
                                                {lecture.title}
                                            </span>
                                            {
                                                !location.pathname.includes("instructor") &&(<span className={`${CourseChaptersStyles.status} px-4`}>{!enrolled ? <IoIosLock className='text-danger'/> : lecture.isWatched?  <IoEye /> : ""}</span>)
                                            }
                                        </div>
                                    ))
                                }
                            </Accordion.Body>
                        </Accordion.Item>
                    ))
                }
            </Accordion>
            
            {showVideo && selectedVideo && (
                <div className={CourseChaptersStyles.overlay}>
                    <Video video={selectedVideo} onClose={() => setShowVideo(false)}/>
                </div>
            )}
        </div>
    )
}

export default CourseChapters