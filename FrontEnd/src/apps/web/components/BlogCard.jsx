import React from 'react'
import BlogCardStyle from '../styles/BlogCard.module.css'
import Card from 'react-bootstrap/Card';
import { Image } from 'react-bootstrap';
import { Link } from 'react-router-dom';
function BlogCard({blog}) {
  return (
     <Link to={`/blogs/${blog.id}`} className='text-decoration-none'>
        <Card className={`border-0 shadow-sm ${BlogCardStyle.blogCard}`}>
        <Card.Img variant="top" src={blog.url} className={BlogCardStyle.blogImage} />
        <Card.Body>
          <span className={BlogCardStyle.tutorial}>Tutorials</span>
          <Card.Title className={`text-capitalize ${BlogCardStyle.title}`}>{blog.title}</Card.Title>
          <Card.Text className={BlogCardStyle.desc}>
            {blog.description.slice(0 , 90)}...
          </Card.Text>
          <div className={`d-flex align-items-center gap-2 mt-4 ${BlogCardStyle.authorInfo}`}>
              <Image fluid roundedCircle src={blog.user.avatar} alt={blog.user.avatar} className={BlogCardStyle.authorPhoto}/>
              <div>
                <h6 className='mb-1'>{blog.user.full_name}</h6>
                <p className='mb-0'>{new Date(blog.createdAt).toDateString()}</p>
              </div>
              <span className='ms-auto'> {blog.estimatedReadingTime} min read</span>
          </div>
        </Card.Body>
      </Card>
     </Link>
  )
}

export default BlogCard
