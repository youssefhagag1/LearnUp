import React from 'react'
import StudentsTable from './StudentsTable'
import { Col, Row } from 'react-bootstrap'
import Tip from '../../../shared/components/Tip';
import { useDispatch } from 'react-redux'
import { useEffect } from 'react'
import { getStudentsInCourses, getStudentStatistics } from '../../../rtk/slices/instructor-slice'
import { useSelector } from 'react-redux'
import { FaUserGraduate, FaUserPlus, FaUserCheck, FaChartLine } from 'react-icons/fa'
import StatisticCardSkeleton from '../../../shared/components/StatisticCardSkeleton';
import TableSkelton from '../../../shared/components/TableSkelton'
function Students() {
  const {students , studentStatistics} = useSelector(state => state.instructor);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getStudentsInCourses())
    dispatch(getStudentStatistics())
  } , [])
  if(!studentStatistics || !students) return <div className='my-4'>
     <Row className='px-3 g-3 mb-4'>
     {Array.from({ length: 4 }).map((_, i) => (
        <Col md={6} xl={3} key={i}>
          <StatisticCardSkeleton />
        </Col>
      ))}
    </Row>
    <TableSkelton theadRows={5} tbodyRows={10}/>
  </div>;
  return (
    <div className='my-4'>
      <Row className='px-3 g-3 mb-4'>
        <Col md={6} xl={3}>
          <Tip title="Total Students" count={studentStatistics.totalStudents} color="#4e73df" bg="#e2e7f9" icon={FaUserGraduate} />
        </Col>
        <Col md={6} xl={3}>
          <Tip title="New This Month" count={studentStatistics.newStudentsThisMonth} color="#1cc88a" bg="#d1f0e8" icon={FaUserPlus} />
        </Col>
        <Col md={6} xl={3}>
          <Tip title="Active Students" count={studentStatistics.activeStudents} color="#36b9cc" bg="#d1f0f7" icon={FaUserCheck} />
        </Col>
        <Col md={6} xl={3}>
          <Tip title="Avg Progress" count={studentStatistics.averageProgress} color="#f6c23e" bg="#fef7e7" icon={FaChartLine} />
        </Col>
      </Row>
      <StudentsTable/>
    </div>
  )
}

export default Students
