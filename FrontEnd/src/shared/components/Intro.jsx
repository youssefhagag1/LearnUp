import React, { useEffect, useState } from 'react'
import IntroStyles from "../../assets/styles/Intro.module.css"
import { FaPlay } from "react-icons/fa6";
import { Image } from 'react-bootstrap';
import Video from './Video'
import Rate from './Rate';
import {useSelector } from 'react-redux';
function Intro() {
  const {course} = useSelector(state => state.courses);
  const [showVideo, setShowVideo] = useState(false);
  if(!course) return null;
  return (
    <div className={IntroStyles.videoContainer}>

      <div className={`d-flex flex-column flex-md-row align-items-md-center ${IntroStyles.info}`}>
        <div className='d-flex align-items-center gap-3'>
          <Image src={course.instructor.avatar} fluid />
          <div>
            <span>Teacher</span>
            <span>{course.instructor.full_name}</span>
          </div>
        </div>

        <div>
          <span>Category</span>
          <span>{course.category}</span>
        </div>

        {
          course.rate > 0 && <div>
          <span>Reviews</span>
          <div className='d-flex gap-2 align-items-center'>
            <span className={`fs-6 ${IntroStyles.rate}`}>{course.rate}</span>
            <Rate rate={course.rate} />
          </div>
        </div>
        }
      </div>

      <div className={IntroStyles.posterWrapper}>
        <button
          className={IntroStyles.playButton}
          onClick={() => setShowVideo(true)}
        >
          <FaPlay />
        </button>

        <div className={IntroStyles.darkLayer}></div>
        <Image src={course.introduction.poster} fluid />
      </div>

      {showVideo && (
        <div className={IntroStyles.overlay}>
          <Video video={course.introduction.video} onClose={() => setShowVideo(false)} />
        </div>
      )}
    </div>
  )
}

export default Intro
