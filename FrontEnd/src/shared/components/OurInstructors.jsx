import React, { useEffect } from 'react'
import OurInstructorsStyles from "../../assets/styles/OurInstructors.module.css"
import { Container, Image } from 'react-bootstrap'
import MainTitle from "./MainTitle"
import MainTitleDesc from "./MainTitleDesc"
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { FaStar } from "react-icons/fa";
import TernaryBtn from './TernaryBtn'
import { Autoplay } from 'swiper/modules';
import { useSelector } from 'react-redux'


function OurInstructors({isAdmin}) {
    const {highestRatedInstructors : instructors} = useSelector(state => state.instructor);
  return (
    <div className={OurInstructorsStyles.ourInstructors}>
        <Container>
             <div>
                <MainTitle title={isAdmin ? "Top Instructors" : "Our Instructors"} />
                {
                  isAdmin ? <MainTitleDesc desc="These are the top 10 highest rated instructors on our platform. They have a proven record of delivering high-quality courses."/> : <MainTitleDesc desc="Learn from the best! Our instructors are industry experts with years of experience. They are passionate about teaching and dedicated to helping you succeed."/>
                }
            </div>
            <Swiper
                modules={[Autoplay]}
                slidesPerView={1}
                spaceBetween={30}
                autoplay={{
                  delay: 2500,
                  disableOnInteraction: false,
                }}
                breakpoints={{
                  768: {
                    slidesPerView: 2,
                    spaceBetween: 20,
                  },
                  992: {
                    slidesPerView: 3,
                    spaceBetween: 20,
                  },
                  1200: {
                    slidesPerView: 4,
                    spaceBetween: 20,
                  },
                }}
                loop={true}
                className={`mySwiper  ${OurInstructorsStyles.swiper}`}
          >
                <div className={isAdmin ? "px-5" : ""}>
            {             
                  instructors.map(instructor => (
                    <SwiperSlide className={OurInstructorsStyles.slide}>
                        <Image src={instructor.avatar} fluid roundedCircle/>
                        <div>
                            <h6 className='mt-2'>{`${instructor.first_name} ${instructor.last_name}`}</h6>
                            <p className='mb-1'>Software Engineer</p>
                            <div className='d-flex align-items-center justify-content-center gap-2'>
                                <FaStar className='text-warning' />
                                <span>{instructor.rate}</span>
                            </div>
                            <TernaryBtn text="view profile" path={`/instructors/${instructor._id}`}/>
                        </div>
                    </SwiperSlide>
                ))
              }
                </div>
          </Swiper>
        </Container>
    </div>
  )
}

export default OurInstructors