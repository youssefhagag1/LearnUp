import React, { useEffect } from 'react'
import styles from "../styles/Dashboard.module.css"
import { useDispatch, useSelector } from 'react-redux';
import { getEarningsPerMonth, getInstructorStatistics, getStudentsPerMonth , getMostActiveteStudents, getHighestEnrolledCourses} from '../../../rtk/slices/instructor-slice';
import { Col, Row } from 'react-bootstrap';
import StatisticCardSkeleton from '../../../shared/components/StatisticCardSkeleton';
import ChartSkeleton from '../../../shared/components/ChartSkeleton';
import CourseCardSkeleton from '../../../shared/components/CourseCardSkeleton';
import UserCardSkeleton from '../../../shared/components/UserCardSkeleton';
import Tip from '../../../shared/components/Tip';
import { SlSocialDropbox } from 'react-icons/sl';
import { FaUserGraduate } from 'react-icons/fa';
import { MdStar, MdAttachMoney } from 'react-icons/md';
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar , Cell  } from "recharts";
import MainTitle from '../../../shared/components/MainTitle';
import UserCard from '../../../shared/components/UserCard';
import CourseCard from '../../../shared/components/CourseCard';
function Dashboard() {
  const {instructorStatistics, studentsPerMonth , earningsPerMonth , mostActiveStudents , highestEnrolledCourses} = useSelector(state => state.instructor);
  const dispatch = useDispatch();
  const COLORS = ["#8884d8", "#82ca9d", "#ff8042"];
  useEffect(() => {
    dispatch(getInstructorStatistics());
    dispatch(getStudentsPerMonth());
    dispatch(getEarningsPerMonth());
    dispatch(getMostActiveteStudents());
    dispatch(getHighestEnrolledCourses());
  }, [])
  if(!instructorStatistics || !studentsPerMonth || !earningsPerMonth || !mostActiveStudents || !highestEnrolledCourses) return <div className='my-4'>
     <Row className='px-3 g-3 mb-4'>
     {Array.from({ length: 4 }).map((_, i) => (
        <Col md={6} xl={3} key={i}>
          <StatisticCardSkeleton />
        </Col>
      ))}
    </Row>
    <Row className='justify-content-center mb-5 px-3 g-3'>
      <Col md={6}>
        <ChartSkeleton />
      </Col>
      <Col md={6}>
        <ChartSkeleton />
      </Col>
    </Row>
    <Row className='px-3 g-4 mb-5'>
      {Array.from({ length: 4 }).map((_, i) => (
        <Col md={6} lg={3} key={i}>
          <CourseCardSkeleton />
        </Col>
      ))}
    </Row>
    <Row className='px-3 g-4 mb-5'>
      {Array.from({ length: 4 }).map((_, i) => (
        <Col md={6} lg={3} key={i}>
          <UserCardSkeleton />
        </Col>
      ))}
    </Row>
    </div>;
  return (
    <div className={`${styles.dashboard} my-4`}>
      <Row className='px-3 g-3 mb-5'>
        <Col md={6} xl={3}>
          <Tip title="Total Courses" count={instructorStatistics.totalCourses} color="#4e73df" bg="#e2e7f9" icon={SlSocialDropbox} />
        </Col>
        <Col md={6} xl={3}>
          <Tip title="Total Students" count={instructorStatistics.totalStudents} color="#1cc88a" bg="#d1f0e8" icon={FaUserGraduate} />
        </Col>
        <Col md={6} xl={3}>
          <Tip title="Rate" count={instructorStatistics.rate} color="#36b9cc" bg="#d1f0f7" icon={MdStar} />
        </Col>
        <Col md={6} xl={3}>
          <Tip title="Total Earnings" count={instructorStatistics.totalEarnings} color="#f6c23e" bg="#fef7e7" icon={MdAttachMoney} />
        </Col>
      </Row>
      <Row className='justify-content-center mb-5 px-3 g-3'>
        <Col md={6}>
          <div className={styles.chartCard}>
            <MainTitle title="Students Per Month" />
            <BarChart data={studentsPerMonth} width="100%" height={300}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="students">
                {studentsPerMonth.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </div>
        </Col>
        <Col md={6}>
        <div className={styles.chartCard}>
          <MainTitle title="Earnings Per Month" />
          <LineChart width="100%" height="300px" data={earningsPerMonth}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="amount" stroke="#0068D9" />
          </LineChart>
        </div>
        </Col>
      </Row>
      <div className={`${styles.coursesSection} pt-5 pb-3 my-5`}>
        <Row className='px-3 g-4 mb-5'>
        <MainTitle title="Highest Enrolled Courses"/>
          {
            highestEnrolledCourses.map(course => (
              <Col md={6} lg={3} key={course.id}>
                <CourseCard course={course} path={"/instructor/courses"} />
              </Col>
            ))
          }
        </Row>
      </div>
      <Row className={`px-3 g-4 mb-5 ${styles.activeUsers}`}>
      <MainTitle title="Most Active Students"/>
        {
          mostActiveStudents.map(student => (
            <Col md={6} lg={3} key={student.id}>
              <UserCard user={student} path={"/instructor/students"} />
            </Col>
          ))
        }
      </Row>
      
    </div>
  )
}

export default Dashboard
