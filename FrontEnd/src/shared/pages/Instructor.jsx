import React, { useEffect } from 'react'
import styles from "../../assets/styles/Instructor.module.css"
import { useSelector , useDispatch } from 'react-redux';
import { getInstructor, getInstructorRate } from './../../rtk/slices/instructor-slice';
import {Container , Row ,  Col, Placeholder } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import Rate from '../components/Rate';
import CourseCard from './../../apps/web/components/CourseCard';
import {
    FaEnvelope,
    FaPhoneAlt,
    FaVenusMars,
    FaBriefcase,
    FaFacebookF,
    FaTwitter,
    FaLinkedinIn,
} from 'react-icons/fa';
import CardSkeleton from '../components/CardSkeleton';
function Instructor() {
    const {instructor , rate} = useSelector(state => state.instructor);
    const dispatch = useDispatch();
    const {id} = useParams();
    useEffect(() => {
        dispatch(getInstructor({id}));
        dispatch(getInstructorRate({id}));
    }, [id , dispatch])
    if(!instructor || !rate === null) {
        return (
            <div className={"my-4"}>
                <Container>
                    <Row className='g-4'>
                        <Col md={4} lg={3}>
                            <div className={`${styles.instructorInfo} p-4 rounded-3`}>
                                <div className={`${styles.profileHeader} d-flex flex-column align-items-center`}>
                                    <Placeholder as="div" bg="secondary" className="rounded-circle" style={{width: '120px', height: '120px', marginBottom: '1rem'}} />
                                    <Placeholder xs={8} bg="secondary" className="rounded mb-2" />
                                    <Placeholder xs={6} bg="secondary" className="rounded mb-3" />
                                </div>
                                <div className={styles.bioSection}>
                                    <Placeholder xs={4} bg="secondary" className="rounded mb-2" as="h5" />
                                    <Placeholder xs={12} bg="secondary" className="rounded mb-2" />
                                    <Placeholder xs={10} bg="secondary" className="rounded" />
                                </div>
                                <div className={styles.aboutSection}>
                                    <Placeholder xs={4} bg="secondary" className="rounded mb-3" as="h5" />
                                    <Placeholder xs={11} bg="secondary" className="rounded mb-2" />
                                    <Placeholder xs={10} bg="secondary" className="rounded mb-2" />
                                    <Placeholder xs={9} bg="secondary" className="rounded mb-2" />
                                    <Placeholder xs={8} bg="secondary" className="rounded mb-3" />
                                </div>
                                <div className={styles.socialSection}>
                                    <Placeholder xs={5} bg="secondary" className="rounded mb-2" as="h5" />
                                    <Placeholder xs={10} bg="secondary" className="rounded mb-2" />
                                    <Placeholder xs={8} bg="secondary" className="rounded mb-2" />
                                    <Placeholder xs={9} bg="secondary" className="rounded" />
                                </div>
                            </div>
                        </Col>
                        <Col md={8} lg={9}>
                            <Row>
                                {
                                    Array.from({ length: 6 }).map((_, index) => (
                                        <Col lg={6} xl={4} key={index} className="mb-4">
                                            <CardSkeleton/>
                                        </Col>
                                    ))

                                }
                            </Row>
                        </Col>
                    </Row>
                </Container>
            </div>
        )
    }
  return (
    <div className={"my-4"}>
      <Container>
        <Row className='g-4'>
            <Col md={4} lg={3}>
                <div className={`${styles.instructorInfo} p-4 rounded-3`}>
                    <div className={`${styles.profileHeader} d-flex flex-column align-items-center`}>
                        <img src={instructor.avatar} alt={instructor.first_name} className={styles.profilePicture} />
                        <h2>{instructor.first_name} {instructor.last_name}</h2>
                        <Rate rate={rate} />
                    </div>
                    <div className={styles.bioSection}>
                        <h5>BIO</h5>
                        <p>{instructor.bio}</p>
                    </div>
                    <div className={styles.aboutSection}>
                        <h5>ABOUT</h5>
                        <div>
                            <FaEnvelope />
                            <a href={`mailto:${instructor.email}`}>{instructor.email}</a>
                        </div>
                        <div>
                            <FaPhoneAlt />
                            <p>{instructor.phone}</p>
                        </div>
                        <div>
                            <FaVenusMars />
                            <p>{instructor.gender}</p>
                        </div>
                        <div>
                            <FaBriefcase />
                            <p>{instructor.experience}</p>
                        </div>
                    </div>
                    <div className={styles.socialSection}>
                        <h5>Social Media</h5>
                        <div>
                            <FaFacebookF />
                            <a href={instructor.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
                        </div>
                        <div>
                            <FaTwitter />
                            <a href={instructor.twitter} target="_blank" rel="noopener noreferrer">Twitter</a>
                        </div>
                        <div>
                            <FaLinkedinIn />
                            <a href={instructor.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                        </div>
                    </div>
                    
                </div>
            </Col>
            <Col md={8} lg={9}>
                <Row>
                    {
                        instructor.courses.map(course => (
                            <Col lg={6} xl={4} key={course.id} className="mb-4">
                                <CourseCard course={course} avatar={instructor.avatar} />
                            </Col>
                        ))

                    }
                </Row>
            </Col>
        </Row>
      </Container>
    </div>
  )
}

export default Instructor
