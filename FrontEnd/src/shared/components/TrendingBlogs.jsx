import React, {useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { trendingBlogs } from '../../rtk/slices/blog-slice';
import { Link } from 'react-router-dom';
import styles from "../../assets/styles/TrendingBlogs.module.css";
import getTimeAgo from '../utils/trendTime';
import { Image } from 'react-bootstrap';
import { MdDateRange } from "react-icons/md";

function TrendingBlogs() {
    const {trending : blogs ,error , loading } = useSelector((state) => state.blogs);
    if(!blogs) return null;
  return (
    <div className={styles.trendingBlogs}>
      <h4>Trending Posts</h4>
      <ul className='list-unstyled mb-0'>
        
        {blogs.map((blog) => (
          <li key={blog._id} className='d-flex gap-3'>
            <div>
              <Image src={blog.url}/>
            </div>
            <div>
              <Link to={`/blogs/${blog.id}`}>{blog.title}</Link>
              <div className='d-flex gap-2 align-items-center'>
                <MdDateRange/>
                <p className='m-0 '>{getTimeAgo(blog.createdAt)}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TrendingBlogs
