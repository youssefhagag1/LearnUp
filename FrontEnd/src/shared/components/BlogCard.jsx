import { Card, Image } from "react-bootstrap";
import styles from "../../assets/styles/BlogCard.module.css"
import { IoMdSettings } from "react-icons/io";
import { FaRegTrashCan } from "react-icons/fa6";
import {Link, useLocation} from  "react-router-dom"
import { useEffect, useRef, useState } from "react";
import { MdEditNote } from "react-icons/md";
function BlogCard({blog , profile , handleRemoveBlog , setUpdate}){
  const {pathname} = useLocation();
  const [showSettings , setShowSettings] = useState(false);
  const actionsRef = useRef();
  useEffect(() => {
    if(showSettings) actionsRef.current.classList.add(styles.active);
    else actionsRef.current.classList.remove(styles.active);
  } ,[showSettings])
    return (
    <div >
      <Link to={pathname.includes("instructor") ? `${blog.id}` : `/blogs/${blog.id}`} className="text-decoration-none">
      <Card className="border-0 shadow-sm">
      <div className="position-relative overflow-hidden">
        <Image src={blog.url} fluid className="rounded-top "/>
       {profile && (
                      <span
                        className="position-absolute top-0 end-0 z-3 text-white p-2"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setShowSettings(prev => !prev);
                        }}
                      >
                        <IoMdSettings size={24} />
                      </span>
                  )}
                  <div ref = {actionsRef} className={styles.actions}>
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setUpdate(blog);
                        setShowSettings(false);
                      }}
                    >
                      <MdEditNote />
                    </button>
                    <button onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleRemoveBlog(blog.id);
                    }}>
                      <FaRegTrashCan/>
                    </button>
                  </div>

      </div>
      <Card.Body className="text-capitalize">
        <h5 className={styles.title}>{blog.title}</h5>
        <Card.Text className={`mb-2 mt-3 ${styles.description}`}>
          {blog.description.slice(0 , 75) + "..."}
        </Card.Text>
      </Card.Body>
      <div className="d-flex justify-content-between align-items-center px-3 pb-3">
        <div className={`${styles.info} d-flex gap-2 align-items-center`}>
            <Image src={blog.user.avatar} fluid/>
            <div >
                <span className="mb-0 d-block">{blog.user.full_name}</span>
                <span >{new Date(blog.user.createdAt).toDateString()}</span>
            </div>
        </div>
        <p className="mb-0">0{blog.estimatedReadingTime} Min Read</p>
      </div>
    </Card>
    </Link>
        
    </div>
    )
}
export default BlogCard;