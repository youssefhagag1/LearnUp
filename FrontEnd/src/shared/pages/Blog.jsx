import React, { useEffect, useState } from 'react'
import styles from "../../assets/styles/Blog.module.css"
import { useDispatch, useSelector } from 'react-redux';
import { getBlogs } from '../../rtk/slices/blog-slice';
import {Col, Container, Row } from 'react-bootstrap';
import BlogCard from '../components/BlogCard';
import { BsArrowClockwise } from "react-icons/bs";
import CardSkeleton from '../components/CardSkeleton';
import PageHeader from '../components/PageHeader';
function Blog() {
  const { data, loading, error } = useSelector(state => state.blogs);
  const dispatch = useDispatch();
  const [limit , setLimit] = useState(9);
  const [showSkelton , setShowSkeleton] = useState(false);

  useEffect(() => {
    dispatch(getBlogs({ limit }));
  }, [limit]);
  useEffect(() => {
    if(loading){
      setShowSkeleton(true)
    }else{
      setShowSkeleton(false)
    }
  } , [loading])




  
  return (
    <div className={styles.blogs}>
     <PageHeader title = {"Latest Updates"} text = {"Reference giving information on its origins, as well as a random Lipsum generator."}/>
      
    {data &&  (<Container className='my-5'>
        <Row className='g-4'>
          {data.blogs.map(blog => (
            <Col md={6} lg={4} key={blog._id}>
              <BlogCard blog={blog} />
            </Col>
          ))}
        </Row>
          {
            showSkelton && <div className="row g-4 my-4">
                              {Array.from({ length: 6 }).map((_, index) => (
                                <div key={index} className="col-xl-4 col-md-6">
                                  <CardSkeleton/>
                                </div>
                              ))}
                            </div>
          }
        {data.total > limit && (
          <button
            onClick={() => setLimit(limit + 9)}
            className={`${styles.more} mt-5 rounded mx-auto d-flex gap-2 align-items-center`}
          >
            <BsArrowClockwise />
            <span>Load More</span>
          </button>
        )}
      </Container>)  }

      {loading && !data && <Container className="my-5">
          <div className="row g-4">
              {Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="col-xl-4 col-md-6">
                  <CardSkeleton/>
                </div>
              ))}
            </div>
        </Container>}

    </div>
  );
}

export default Blog;
