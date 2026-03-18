import React from 'react'
import { CiUser } from "react-icons/ci";
import { TfiCommentAlt } from "react-icons/tfi";
import { FaQuoteLeft } from "react-icons/fa";
import {Image } from 'react-bootstrap';
import styles from "../../assets/styles/BlogInfo.module.css"
function BlogInfo({blog}) {

  return (
                <div className={styles.blog}>
                    <Image src={blog.url} fluid className='rounded-2 mb-4'/>
                    <div className={styles.info}>
                          <div className='d-flex gap-4 text-capitalize mb-4'>
                            <div className='d-flex align-items-center gap-2'>
                              <CiUser />
                              <p className='m-0'>by {blog.user.first_name} {blog.user.last_name}</p>
                            </div>
                            <div className='d-flex align-items-center gap-2'>
                              <TfiCommentAlt />
                              <p className='m-0 '>{blog.comments.length} comments</p>
                            </div>
                          </div>
                          <p className='mb-5 lh-lg text-capitalize'>{blog.description}</p>
                    </div>
                <div className={`d-lg-flex gap-5 align-items-center ${styles.quote}`}>
                      <FaQuoteLeft/>
                    <div className='mt-4 mt-lg-0'>
                        <blockquote className='mb-4 text-capitalize'>{blog.quote}</blockquote>
                        <h6>- {blog.user.first_name} {blog.user.last_name}</h6>
                    </div>
                </div>
                </div>
  )
}

export default BlogInfo
