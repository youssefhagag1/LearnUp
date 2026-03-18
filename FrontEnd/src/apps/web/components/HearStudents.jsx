import React, { useEffect } from 'react'
import HearStudentsStyles from "../styles/HearStudents.module.css"
import { Container, Image } from 'react-bootstrap'
import MainTitle from '../../../shared/components/MainTitle'
import MainTitleDesc from '../../../shared/components/MainTitleDesc'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Autoplay } from 'swiper/modules';
import Rate from '../../../shared/components/Rate'
import { useSelector } from 'react-redux'


function HearStudents() {
  const {reviews} = useSelector(state => state.review);
  return (
    <div className={HearStudentsStyles.hearStudents}>
      <Container>
        <div>
          <MainTitle title="Hear from our students" />
          <MainTitleDesc desc="Discover What Learners Around the World Are Saying About Our Courses" />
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
                  1200: {
                    slidesPerView: 3,
                    spaceBetween: 20,
                  },
                }}
                loop={true}
                className={`mySwiper mt-5`}
          >
            {
                reviews.map(review => (
                    <SwiperSlide key={review._id} className={`p-4 border rounded bg-white ${HearStudentsStyles.slide}`}>
                      <Rate rate={review.rate} />
                        <p className='mb-1 mt-2 fw-bold fs-5'>"{review.course.title}"</p>
                        <p >{review.comment}</p>
                        <div className='d-flex align-items-center px-3 py-2 rounded gap-2'>
                          <Image src={review.user.avatar} roundedCircle fluid/>
                          <div>
                            <span className='fw-bold'>{review.user.full_name}</span>
                            <p className='mb-0 text-muted'>{new Date(review.createdAt).toDateString()}</p>
                          </div>
                          <span className='ms-auto rounded-pill px-3 py-1 text-white'>student</span>
                        </div>
                    </SwiperSlide>
                ))
            }
          </Swiper>
      </Container>
      
    </div>
  )
}

export default HearStudents
