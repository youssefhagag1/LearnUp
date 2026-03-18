import React, { useEffect } from 'react'
import styles from "../styles/Dashboard.module.css"
import { useDispatch, useSelector } from 'react-redux';
import { getAdminDashboardAnalytics } from '../../../rtk/slices/admin-slice';
import { Col, Row } from 'react-bootstrap';
import Tip from '../../../shared/components/Tip';
import { SlSocialDropbox } from 'react-icons/sl';
import { FaUserFriends, FaUserGraduate } from 'react-icons/fa';
import { MdAttachMoney } from 'react-icons/md';
import StatisticCardSkeleton from '../../../shared/components/StatisticCardSkeleton';
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell, Legend, BarChart, Bar  } from "recharts";
import MainTitle from './../../../shared/components/MainTitle';
import ChartSkeleton from '../../../shared/components/ChartSkeleton';
import OurInstructors from '../../../shared/components/OurInstructors';
import { getHighestRatedInstructors } from '../../../rtk/slices/instructor-slice';
import OurCourses from '../../../shared/components/OurCourses';
import { fetchCourses } from '../../../rtk/slices/courses-slice';
import LatestStudents from './LatestStudents';
import CourseCardSkeleton from '../../../shared/components/CourseCardSkeleton';
import UserCardSkeleton from '../../../shared/components/UserCardSkeleton';
function Dashboard() {
    const {
      overview ,
      usersPerMonth,
      studentsPerMonth ,
      instructorsPerMonth,
      enrollmentsPerMonth ,
      coursesStatusDistribution ,
      usersGenderDistribution,
      coursesLevelDistribution,
      coursesCategoryDistribution,
      latestStudents
    } = useSelector(state => state.admin);
    const {highestRatedInstructors : instructors} = useSelector(state => state.instructor);
    const { data : courses } = useSelector(state => state.courses);
    const dispatch = useDispatch();
    const COLORS = ["#8884d8", "#82ca9d", "#ff8042"];
    useEffect(() => {
      dispatch(getAdminDashboardAnalytics());
        dispatch(getHighestRatedInstructors());
        dispatch(fetchCourses({page : 1 , limit : 8 , rate : 5}));
    }, [dispatch]);
    if(
      !overview ||
      !usersPerMonth ||
      !studentsPerMonth ||
      !instructorsPerMonth ||
      !enrollmentsPerMonth ||
      !coursesStatusDistribution ||
      !usersGenderDistribution ||
      !coursesLevelDistribution ||
      !coursesCategoryDistribution ||
      !instructors ||
      !courses ||
      !latestStudents

      ) return <div className='mt-4'>
        <Row className='px-3 g-3 mb-4'>
            {Array.from({ length: 4 }).map((_, i) => (
                <Col md={6} xl={3} key={i}>
                <StatisticCardSkeleton />
                </Col>
            ))}
        </Row>
        <Row className='justify-content-center mb-5 px-3 g-3'>
          {Array.from({ length: 8 }).map((_, i) => (
                <Col md={6} key={i}>
                <ChartSkeleton />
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
        <Row className='px-3 g-4 mb-5'>
          {Array.from({ length: 4 }).map((_, i) => (
            <Col md={6} lg={3} key={i}>
              <UserCardSkeleton />
            </Col>
          ))}
        </Row>
        <Row className='px-3 g-4 mb-5'>
          {Array.from({ length: 4 }).map((_, i) => (
            <Col md={6} lg={3} key={i}>
              <CourseCardSkeleton />
            </Col>
          ))}
        </Row>
    </div>
  return (
    <div className={`${styles.dashboard} mt-4`}>
      <Row className='mb-5 g-4 px-3'>
        <Col md={6} xl={3}>
          <Tip title="Total Courses" count={overview.totalCourses} color="#4e73df" bg="#e2e7f9" icon={SlSocialDropbox} />
        </Col>
        <Col md={6} xl={3}>
          <Tip title="Total Students" count={overview.totalStudents} color="#1cc88a" bg="#d1f0e8" icon={FaUserGraduate} />
        </Col>
        <Col md={6} xl={3}>
          <Tip title="Total Instructors" count={overview.totalInstructors} color="#36b9cc" bg="#d1f0f7" icon={FaUserFriends} />
        </Col>
        <Col md={6} xl={3}>
          <Tip title="Total Earnings" count={overview.totalEarnings} color="#f6c23e" bg="#fef7e7" icon={MdAttachMoney} />
        </Col>
      </Row>
      <div className={`px-3 ${styles.charts}`}>
        <Row className='justify-content-center g-4'>
          <Col md={6} lg={4}>
            <div className={styles.chartCard}>
              <MainTitle title="Users Per Month" />
              <BarChart data={usersPerMonth} width="100%" height={300}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="users">
                  {usersPerMonth.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </div>
          </Col>
          <Col md={6} lg={4}>
              <div className={styles.chartCard}>
                <MainTitle title="Level Distribution" />
                <PieChart width="100%" height={280}>
                  <Pie
                    data={coursesLevelDistribution}
                    dataKey="count"
                    nameKey="level"
                    cx="50%"
                    cy="50%"
                    outerRadius={120}
                    label
                  >
                    {coursesLevelDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </div>
          </Col>
          <Col md={6} lg={4}>
              <div className={styles.chartCard}>
                <MainTitle title="Students Per Month" />
                <LineChart width="100%" height={300} data={studentsPerMonth}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="students" stroke="#0068D9" />
                </LineChart>
              </div>
          </Col>
          <Col md={6} lg={4}>
              <div className={styles.chartCard}>
                <MainTitle title="Status Distribution" />
                <PieChart width="100%" height={280}>
                  <Pie
                    data={coursesStatusDistribution}
                    dataKey="count"
                    nameKey="status"
                    cx="50%"
                    cy="50%"
                    outerRadius={120}
                    label
                  >
                    {coursesStatusDistribution.map((entry, index) => (
                      <Cell fill={COLORS[index]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </div>
          </Col>
          <Col md={6} lg={4}>
            <div className={styles.chartCard}>
              <MainTitle title="Enrollments Per Month" />
              <LineChart width="100%" height={300} data={enrollmentsPerMonth}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="enrollments" stroke="#0068D9" />
              </LineChart>
            </div>
          </Col>
          <Col md={6} lg={4}>
              <div className={styles.chartCard}>
                <MainTitle title="Instructors Per Month" />
                <BarChart data={instructorsPerMonth} width="100%" height={300}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="instructors">
                    {instructorsPerMonth.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </div>
          </Col>
          <Col md={6}>
            <div className={styles.chartCard}>
              <MainTitle title="Courses Category Distribution" />
              <PieChart width="100%" height={280}>
                <Pie
                  data={coursesCategoryDistribution}
                  dataKey="count"
                  nameKey="category"
                  cx="50%"
                  cy="50%"
                  outerRadius={120}
                  label
                >
                  {coursesCategoryDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </div>
          </Col>
          <Col md={6}>
            <div className={styles.chartCard}>
              <MainTitle title="Gender Distribution" />
              <PieChart width="100%" height={280}>
                <Pie
                  data={usersGenderDistribution}
                  dataKey="count"
                  nameKey="gender"
                  cx="50%"
                  cy="50%"
                  outerRadius={120}
                  label
                >
                  {usersGenderDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </div>
          </Col>
        </Row>
      </div>
      <OurInstructors isAdmin={true}/>
      <LatestStudents/>
      <OurCourses/>
    </div>
  )
}

export default Dashboard
