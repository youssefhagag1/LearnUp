import React from 'react'
import DiscoverCategoriesStyles from "../styles/DiscoverCategories.module.css"
import { Container, Image } from 'react-bootstrap'
import MainTitle from "../../../shared/components/MainTitle"
import MainTitleDesc from "../../../shared/components/MainTitleDesc"
import categories1 from "../../../assets/images/categories1.png";
import categories2 from "../../../assets/images/categories2.png";
import categories3 from "../../../assets/images/categories3.png";
import categories4 from "../../../assets/images/categories4.png";
import categories5 from "../../../assets/images/categories5.png";
import categories6 from "../../../assets/images/categories6.png";
import categories7 from "../../../assets/images/categories7.png";
import categories8 from "../../../assets/images/categories8.png";
import categories9 from "../../../assets/images/categories9.png";
import { PiVideoLight } from "react-icons/pi";

const categories = [
    {
        id : 1,
        title : "development",
        numCourses : 23 ,
        photo : categories1
    },
    {
        id : 2,
        title : "Business",
        numCourses : 23 ,
        photo : categories2
    },
    {
        id : 3,
        title : "Accounting",
        numCourses : 23 ,
        photo : categories3
    },
    {
        id : 4,
        title : "IT & Software",
        numCourses : 23 ,
        photo : categories4
    },
    {
        id : 5,
        title : "Art & Design",
        numCourses : 23 ,
        photo : categories5
    },
    {
        id : 6,
        title : "Marketing",
        numCourses : 23 ,
        photo : categories6
    },
    {
        id : 7,
        title : "Photography",
        numCourses : 23 ,
        photo : categories7
    },
    {
        id : 8,
        title : "Health & Fitness",
        numCourses : 23 ,
        photo : categories8
    },
    {
        id : 9,
        title : "Lifestyle",
        numCourses : 23 ,
        photo : categories9
    },
]

function DiscoverCategories() {
  return (
    <div className={DiscoverCategoriesStyles.discoverCategories}>
      <Container>
        <div>
            <MainTitle title="Discover Categories"/>
            <MainTitleDesc desc="Browse a Wide Range of Subjects to Start Learning What You Love"/>
        </div>
        <div className={`row g-4 mt-5 ${DiscoverCategoriesStyles.categories}`}>
            {
                categories.map(category => (
                    <div className='col-lg-4 col-md-6'>
                        <div key={category.id} className={` d-flex  gap-3  align-items-center ${DiscoverCategoriesStyles.category}`}>
                            <Image src={category.photo}/>
                            <div className={DiscoverCategoriesStyles.info}>
                                <h5 className='text-capitalize'>{category.title}</h5>
                                <div className='d-flex align-items-center gap-2'>
                                    <PiVideoLight size={18}/>
                                    <span>{category.numCourses} Courses</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))
            }
        </div>
      </Container>
    </div>
  )
}

export default DiscoverCategories
