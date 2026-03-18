import React, { useEffect, useRef, useState } from 'react'
import VideoStyles from "../../assets/styles/Video.module.css"
import { FaPlay, FaPause, FaXmark } from "react-icons/fa6";
import { MdSpeed } from "react-icons/md";

function Video({video, onClose}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [showSpeedMenu, setShowSpeedMenu] = useState(false);
  const videoRef = useRef(null);
    useEffect(() => {
        setIsPlaying(true);
        setTimeout(() => {
            videoRef.current.play();
        } , 50)
    } , [])
  const changeSpeed = (value) => {
    setSpeed(value);
    if (videoRef.current) {
      videoRef.current.playbackRate = value;
    }
    setShowSpeedMenu(false);
  };

  const handleVideoEnd = () => {
    setIsPlaying(false);
  };

  const handleClose = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setIsPlaying(false);
    if (onClose) {
      onClose();
    }
  };

  return (
    <div className={VideoStyles.videoWrapper}>
      <div className={VideoStyles.closeButton}>
        <span className='text-white'>
          <FaXmark onClick={handleClose} />
        </span>
      </div>

      <video ref={videoRef} onEnded={handleVideoEnd}>
        <source src={video} type="video/mp4" />
      </video>

      <div className={VideoStyles.controles}>
        {isPlaying ? (
          <span className='text-white' onClick={() => {
            videoRef.current.pause();
            setIsPlaying(false);
          }}>
            <FaPause />
          </span>
        ) : (
          <span className='text-white' onClick={() => {
            videoRef.current.play();
            setIsPlaying(true);
          }}>
            <FaPlay />
          </span>
        )}

        <div className={VideoStyles.speedContainer}>
          <span 
            className={`${VideoStyles.speedIcon} ${showSpeedMenu ? VideoStyles.speedIconActive : ''}`}
            onClick={() => setShowSpeedMenu(!showSpeedMenu)}
          >
            <MdSpeed size={20} />
            <span className={VideoStyles.speedText}>{speed}x</span>
          </span>
          
          {showSpeedMenu && (
            <div className={VideoStyles.speedMenu}>
              {[0.5, 0.75, 1, 1.25, 1.5, 2].map((speedOption) => (
                <div
                  key={speedOption}
                  className={`${VideoStyles.speedOption} ${speed === speedOption ? VideoStyles.speedOptionActive : ''}`}
                  onClick={() => changeSpeed(speedOption)}
                >
                  {speedOption}x
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Video
