import React from 'react'
import MainTitle from '../../../shared/components/MainTitle';
import MainTitleDesc from '../../../shared/components/MainTitleDesc';
import { useSelector } from 'react-redux';
import { Col, Row } from 'react-bootstrap';
import UserCard from '../../../shared/components/UserCard';
function LatestStudents() {
    const {latestStudents} = useSelector(state => state.admin);
  return (
    <div className='px-3 my-5'>
        <MainTitle title="Latest Students" />
        <MainTitleDesc desc="Meet our newest members and see who has recently joined our learning community." />
        <Row className='g-3 mt-2'>
            {latestStudents.map(student => (
                <Col md={6} lg={3} key={student.id}>
                    <UserCard user={student} path={`students`}/>
                </Col>
            ))}
        </Row>
      
    </div>
  )
}

export default LatestStudents
