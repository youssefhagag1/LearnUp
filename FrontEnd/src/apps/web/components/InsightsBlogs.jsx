import React, { useEffect } from 'react'
import { Container } from 'react-bootstrap'
import MainTitle from '../../../shared/components/MainTitle'
import MainTitleDesc from '../../../shared/components/MainTitleDesc'
import InsightsBlogsStyle from '../styles/InsightsBlogs.module.css'
import BlogCard from './BlogCard'
import { Link } from 'react-router-dom'
import { useSelector} from 'react-redux'

function InsightsBlogs() {
    const {trending : blogs  } = useSelector((state) => state.blogs);

  return (
    <div className={InsightsBlogsStyle.insightsBlogs}>
      <Container>
        <div>
            <MainTitle title={"Insights & Updates"}/>
            <MainTitleDesc desc = {"Stay Informed with the Latest News, Tips, and Trends in Online Learning"}/>
        </div>
        <div className='row mt-5  gx-3'>
            {blogs.map((blog) => (
                <Link key={blog.id} className=' col-md-6 col-lg-4 mb-4 text-decoration-none' to={`/blog/${blog.id}`}>
                    <BlogCard blog={blog}/>
                </Link>
            ))}
        </div>

      </Container>
    </div>
  )
}

export default InsightsBlogs
