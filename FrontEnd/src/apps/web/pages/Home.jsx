import React, { useEffect } from 'react'
import HeroSection from '../components/HeroSection'
import Founders from '../components/Founders'
import OurCourses from '../../../shared/components/OurCourses'
import DiscoverCategories from '../components/DiscoverCategories'
import OurInstructors from '../../../shared/components/OurInstructors'
import WhyLearnUp from '../components/WhyLearnUp'
import HearStudents from '../components/HearStudents'
import InsightsBlogs from '../components/InsightsBlogs'
import Subscribe from '../components/Subscribe'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCourses } from '../../../rtk/slices/courses-slice'
import { getHighestRatedInstructors } from '../../../rtk/slices/instructor-slice'
import { topReviews } from '../../../rtk/slices/review-slice'
import { trendingBlogs } from '../../../rtk/slices/blog-slice'
import styles from "../styles/Home.module.css"

function Home() {
  const { data } = useSelector(state => state.courses);
  const {highestRatedInstructors : instructors} = useSelector(state => state.instructor);
  const {reviews} = useSelector(state => state.review);
  const {trending : blogs  } = useSelector((state) => state.blogs);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchCourses({page : 1 , limit : 8 , rate : 5}));
    dispatch(getHighestRatedInstructors());
    dispatch(topReviews());
    dispatch(trendingBlogs())
  }, []);
  if(!data || !instructors || !reviews || !blogs) return <div className='vh-100 d-flex align-items-center justify-content-center'>
    <span class={styles.loader}></span>
  </div>
  
  return (
    <div>
           <HeroSection/>
           <Founders/>
           <OurCourses/>
           <DiscoverCategories/>
           <OurInstructors/>
           <WhyLearnUp/>
           <HearStudents/>
           <InsightsBlogs/>
           <Subscribe/>
    </div>
  )
}

export default Home
