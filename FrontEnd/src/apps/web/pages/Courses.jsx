import { useEffect, useState } from 'react';
import PageTitle from '../components/PageTitle';
import Subscribe from '../components/Subscribe';
import styles from "../styles/Courses.module.css";
import { Card, Col, Container, Offcanvas, Placeholder, Row } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import { fetchCourses } from '../../../rtk/slices/courses-slice';
import CourseCard from '../components/CourseCard';
import { FaCaretLeft, FaCaretRight } from "react-icons/fa6";
import { MdSearchOff, MdTune } from 'react-icons/md';
import { useSearchParams } from 'react-router-dom';
import CoursesFilter from '../components/CoursesFilter';

function Courses() {

  const [searchParams, setSearchParams] = useSearchParams();

  const [page, setPage] = useState(Number(searchParams.get("page")) || 1);
  const [limit, setLimit] = useState(Number(searchParams.get("limit")) || 6);
  const [showFilter, setShowFilter] = useState(false);
  const [filter , setFilter] = useState({search : "" , level : "" , price : "" , rate : ""})

  const { data } = useSelector(state => state.courses);
  const dispatch = useDispatch();

  useEffect(() => {

    setSearchParams({ page, limit});

    if(Object.keys(filter).length > 0){
      for(const key in filter){
        if(filter[key]){
          setSearchParams({...searchParams , [key] : filter[key]})
        }
    }
  } 

    dispatch(fetchCourses({
      page,
      limit,
      ...filter
    }));

  }, [page, limit,filter, dispatch, setSearchParams]);

useEffect(() => {
    setPage(1);
    setShowFilter(false);
  }
, [filter])


  const pagination = () => {
    const options = [];

    if (page > 1) {
      options.push(
        <button
          key="prev"
          onClick={() => setPage(page - 1)}
          className={styles.prev}
        >
          <FaCaretLeft />
        </button>
      );
    }

    if (data) {
      for (let i = 1; i <= data.totalPages; i++) {
        options.push(
          <button
            key={i}
            onClick={() => setPage(i)}
            className={`${styles.pagenationBtn} ${page === i ? styles.active : ""}`}
          >
            {i}
          </button>
        );
      }
    }

    if (data && page < data.totalPages) {
      options.push(
        <button
          key="next"
          onClick={() => setPage(page + 1)}
          className={styles.next}
        >
          <FaCaretRight />
        </button>
      );
    }

    return options;
  };

  const isLoading = !data;
  const hasCourses = data?.courses?.length > 0;

  const renderSkeletonCards = () => {
    return Array.from({ length: limit }).map((_, i) => (
      <Col md={6} lg={4} key={`skeleton-${i}`}>
        <Card className={`h-100 border-0 shadow-sm ${styles.courseSkeleton}`}>
          <Placeholder animation="glow" className={styles.skeletonPoster}>
            <Placeholder xs={12} className={styles.skeletonFill} />
          </Placeholder>
          <Card.Body>
            <Placeholder animation="glow">
              <Placeholder xs={8} />
            </Placeholder>
            <Placeholder animation="glow">
              <Placeholder xs={12} />
              <Placeholder xs={10} />
            </Placeholder>
            <Placeholder animation="glow" className="mt-3">
              <Placeholder xs={5} />
            </Placeholder>
          </Card.Body>
        </Card>
      </Col>
    ));
  };

  return (
    <div className={styles.coursesPage}>

      <PageTitle title="All Courses" />

      <Container className='my-4'>
        <div className='d-lg-none mb-3'>
          <button
            type='button'
            className={`btn d-flex align-items-center justify-content-center gap-2 ${styles.mobileFilterBtn}`}
            onClick={() => setShowFilter(true)}
          >
            <MdTune />
            Filters
          </button>
        </div>

        <Offcanvas
          show={showFilter}
          onHide={() => setShowFilter(false)}
          placement='start'
          className={styles.offcanvasPanel}
        >
          <Offcanvas.Header closeButton className='navOffcanvasHeader'>
            <Offcanvas.Title>Filters</Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body>
            <CoursesFilter setFilter={setFilter} filter={filter}/>
          </Offcanvas.Body>
        </Offcanvas>

        <Row className='g-4'>

          <Col lg={4} xl={3} className='d-none d-lg-block'>
          <CoursesFilter setFilter={setFilter} filter={filter}/>
          </Col>
          <Col xs={12} lg={8} xl={9}>

            <Row className='g-4'>
              {isLoading && renderSkeletonCards()}

              {!isLoading && hasCourses && (data.courses.map(course => (
                <Col lg={6} xl={4} key={course.id}>
                  <CourseCard course={course} />
                </Col>
              )))}

              {!isLoading && !hasCourses && (
                <Col xs={12}>
                  <div className={`${styles.emptyState} d-flex flex-column justify-content-center align-items-center text-center`}>
                    <MdSearchOff className={styles.emptyIcon} />
                    <h5 className='mb-1'>No courses found</h5>
                    <p className='text-muted mb-0'>Try changing search terms or filter options.</p>
                  </div>
                </Col>
              )}
            </Row>

            {!isLoading && data.totalPages > 1 && hasCourses && (
              <div className={`d-flex justify-content-center mt-4 gap-2 ${styles.pagenation}`}>
                {pagination()}
              </div>
            )}

          </Col>

        </Row>
      </Container>

      <Subscribe />

    </div>
  );
}

export default Courses;