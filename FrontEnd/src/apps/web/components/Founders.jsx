import React from 'react'
import FoundersStyles from '..//styles/Founders.module.css'
import { Container, Image } from 'react-bootstrap';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import brand1 from '../../../assets/images/brand1.png'
import brand2 from '../../../assets/images/brand2.png'
import brand3 from '../../../assets/images/brand3.png'
import brand4 from '../../../assets/images/brand4.png'
import brand5 from '../../../assets/images/brand5.png'
import brand6 from '../../../assets/images/brand6.png'
import brand7 from '../../../assets/images/brand7.png'
import brand8 from '../../../assets/images/brand8.png'

function Founders() {
  return (
    <div className={FoundersStyles.foundersSection}>
      <Container>
        <h5 className='text-center mb-5'>Learn from founders/operators of top.</h5>
        <Swiper
            modules={[Autoplay]}
            slidesPerView={2}
            spaceBetween={30}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            breakpoints={{
              576: {
                slidesPerView: 3,
                spaceBetween: 40,
              },
              768: {
                slidesPerView: 4,
                spaceBetween: 50,
              },
              992: {
                slidesPerView: 5,
                spaceBetween: 60,
              },
              1200: {
                slidesPerView: 6,
                spaceBetween: 80,
              },
            }}
            loop={true}
            className={`${FoundersStyles.swiper} mySwiper brandsSwiper`}>
            <SwiperSlide><Image src={brand1} alt='Brand 1'/></SwiperSlide>
            <SwiperSlide><Image src={brand2} alt='Brand 2'/></SwiperSlide>
            <SwiperSlide><Image src={brand3} alt='Brand 3'/></SwiperSlide>
            <SwiperSlide><Image src={brand4} alt='Brand 4'/></SwiperSlide>
            <SwiperSlide><Image src={brand5} alt='Brand 5'/></SwiperSlide>
            <SwiperSlide><Image src={brand6} alt='Brand 6'/></SwiperSlide>
            <SwiperSlide><Image src={brand7} alt='Brand 7'/></SwiperSlide>
            <SwiperSlide><Image src={brand8} alt='Brand 8'/></SwiperSlide>
        </Swiper>
      </Container>
    </div>
  )
}

export default Founders