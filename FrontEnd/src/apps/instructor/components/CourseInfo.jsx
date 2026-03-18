import React, { useEffect } from 'react'
import styles from "../styles/CourseInfo.module.css"
import { useDispatch, useSelector } from 'react-redux';
import { fetchPublicCourse, reset } from './../../../rtk/slices/courses-slice';
import { NavLink, Outlet, useParams } from 'react-router-dom';
import { Col, Container, Row } from 'react-bootstrap';
import InstructorCourseInfo from "../../../shared/components/InstractorCourseInfo"
import Tip from '../../../shared/components/Tip';
import { MdStar } from 'react-icons/md';
import { BsCameraVideo } from 'react-icons/bs';
import { LuUsersRound } from 'react-icons/lu';
import { BiCategory } from "react-icons/bi";
import { GrStatusGood } from "react-icons/gr";
import { GrStatusDisabled } from "react-icons/gr";
import Spinner from '../../../shared/components/Spinner';

const activeNavLink = ({isActive}) => ({
    backgroundColor : isActive ? "var(--maincolor)" : "#fff",
    color : isActive ? "#fff" : "color: color-mix(in srgb, var(--inversecolor), transparent 10%)"
  })
function CourseInfo() {
    const {id} = useParams();
    const {course} = useSelector(state => state.courses);
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(fetchPublicCourse({id}));
        return () => dispatch(reset())
    } , []);
    useEffect(() => {
      console.log(course)
    } ,[])
    if(!course) return <div className='d-flex justify-content-center align-items-center vh-100'>
      <Spinner/>
    </div>;
  return (
    <div className={styles.courseInfo}>
      <Container className='my-4'>
        <Row className='g-4'>
          <Col md={6} lg={4} xl={3} >
          <div className={`text-capitalize d-flex flex-column justify-content-between p-3   rounded text-white ${styles.mainInfo}`}>
            <h2>{course.title}</h2>
          <div className='d-flex align-items-center gap-2'>
            <BiCategory />
            <span>{course.category}</span>
          </div>
          <div className='d-flex align-items-center gap-2'>
            {course.status === "published" ? <GrStatusGood /> :<GrStatusDisabled /> }
            <span>{course.status}</span>
          </div>
          </div>
          </Col>
          <Col md={6} lg={4} xl={3}>
          <Tip
            title="Total Lectures"
            count={course.numLectures}
            color="#00adb6"
            bg="#e5f7f8"
            icon={BsCameraVideo}
          />
        </Col>
          <Col md={6} lg={4} xl={3}>
          <Tip
            title="Enrolled Students"
            count={course.numStudents}
            color="#f7b320"
            bg="#fef7e8"
            icon={LuUsersRound}
          />
        </Col>
          <Col md={6} lg={4} xl={3}>
          <Tip
            title="Rate"
            count={course.rate || 0}
            color="#f10750"
            bg="#fee6ed"
            icon={MdStar}
          />
        </Col>
        </Row>
      </Container>
      <div className={styles.tabs}>
        <Container>
            <Row className='g-4'>
              <Col lg={8}>
                  <nav className={`${styles.nav} justify-content-center justify-content-md-start`}>
                  <NavLink end style={activeNavLink}  to={""}>overview</NavLink>
                  <NavLink style={activeNavLink} to={"circullum"}>circullum</NavLink>
                  <NavLink style={activeNavLink} to={"reviews"}>reviews</NavLink>
                  <NavLink style={activeNavLink} to={"intro"}>Intro</NavLink>
                </nav>
                <Outlet/>
              </Col>
              <Col lg={4}>
                <InstructorCourseInfo course={course}  isInstructor = {true}/>
              </Col>
            </Row>
      </Container>
      </div>
    </div>
  )
}

export default CourseInfo
