import React, { useEffect, useState } from 'react'
import styles from "../styles/Courses.module.css"
import { useDispatch, useSelector } from 'react-redux'
import { getCourses, getInstructorRate } from '../../../rtk/slices/instructor-slice';
import { SlSocialDropbox } from "react-icons/sl";
import { NavLink, Outlet } from 'react-router-dom';
import { Col, Row } from 'react-bootstrap';
import Tip from '../../../shared/components/Tip';
import { MdOutlinePublish, MdOutlineDrafts, MdStar } from "react-icons/md";
import AddButton from './AddButton';
import StatisticCardSkeleton from '../../../shared/components/StatisticCardSkeleton';
import SkeletonButton from './SkeletonButton';
import TableSkelton from '../../../shared/components/TableSkelton';

function Courses() {
  const activeNavLink = ({isActive}) => ({
    backgroundColor : isActive ? "var(--maincolor)" : "",
    color : isActive ? "#fff" : "color: color-mix(in srgb, var(--inversecolor), transparent 10%)"
  })
  const {courses , rate } = useSelector(state => state.instructor);

  const {user} = useSelector(state => state.profile);
  
  const dispatch = useDispatch();
  useEffect( () => {
     dispatch(getCourses())
    } , []);
  useEffect(() => {
    if(user?.id) dispatch(getInstructorRate({id : user.id}))
  },[user])


  if(!courses.draft || !courses.published || !rate === null) return <div>
    <Row className='mb-4 mt-1 px-3 g-3'>
     {Array.from({ length: 4 }).map((_, i) => (
        <Col md={6} lg={3} key={i}>
          <StatisticCardSkeleton />
        </Col>
      ))}
    </Row>
    <div className='d-flex justify-content-between flex-wrap gap-4 px-3 mb-3'>
      <div >
        <SkeletonButton/>
      </div>
      <div className='d-flex flex-wrap gap-4'>
        <SkeletonButton/>
        <SkeletonButton light={true}/>
        <SkeletonButton light={true}/>
      </div>
    </div>
    <TableSkelton theadRows={7} tbodyRows={10}/>
  </div>;
  
  return (
    <div className={`${styles.courses} my-4`}>
      <Row className='mx-0 g-4'>
        <Col md={6} lg={4} xl={3}>
          <Tip
            title="Total Courses"
            count={courses.draft.length + courses.published.length}
            color="#00adb6"
            bg="#e5f7f8"
            icon={SlSocialDropbox}
          />
        </Col>

        <Col md={6} lg={4} xl={3}>
          <Tip
            title="Published Courses"
            count={courses.published.length}
            color="#f7b320"
            bg="#fef7e8"
            icon={MdOutlinePublish}
          />
        </Col>

        <Col md={6} lg={4} xl={3}>
          <Tip
            title="Draft Courses"
            count={courses.draft.length}
            color="#f10750"
            bg="#fee6ed"
            icon={MdOutlineDrafts}
          />
        </Col>

        <Col md={6} lg={4} xl={3}>
          <Tip
            title="Rate"
            count={rate}
            color="#25a55f"
            bg="#f5fcec"
            icon={MdStar}
          />
        </Col>
      </Row>

      <div>
        <div className={styles.nav}>
          <AddButton/>
          <div>
            <NavLink end style={activeNavLink} to={"."}>All</NavLink>
            <NavLink style={activeNavLink} to={"published"}>Published</NavLink>
            <NavLink style={activeNavLink} to={"draft"}>Draft</NavLink>
          </div>
        </div>
        <Outlet/>
      </div>
      
    </div>
  )
}

export default Courses
