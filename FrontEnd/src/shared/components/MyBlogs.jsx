import React, { use, useEffect, useRef, useState } from 'react'
import styles from "../../assets/styles/MyBlogs.module.css"
import { useDispatch, useSelector } from 'react-redux'
import { createBlog, removeBlog, reset, updateBlog, userBlogs } from '../../rtk/slices/blog-slice';
import Spinner from "./Spinner"
import { Col, Row } from 'react-bootstrap';
import BlogCard from './BlogCard';
import Swal from 'sweetalert2'
import MainBtn from "./MainBtn"
import CardSkeleton from './CardSkeleton';
import { useLocation } from 'react-router-dom';
function MyBlogs() {
    const {pathname} = useLocation();
    const [title , setTitle] = useState("");
    const [estimatedReadingTime , setEstimatedReadingTime] = useState("");
    const [photo , setPhoto] = useState("");
    const [quote , setQuote] = useState("");
    const [description , setDescription] = useState("");
    const {status , blogs, loading, error } = useSelector(state => state.blogs);
    const formRef = useRef(null);

    const dispatch = useDispatch();

    const [update , setUpdate] = useState(false);

    useEffect(() => {
        dispatch(userBlogs());
        return () => dispatch(reset());
    }, []);


   useEffect(() => {
    if (update && formRef.current) {
        formRef.current.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
        setTitle(update.title);
        setEstimatedReadingTime(update.estimatedReadingTime);
        setPhoto(update.url);
        setQuote(update.quote);
        setDescription(update.description)
    }
}, [update]);


    const handleRemoveBlog = id => {
        dispatch(removeBlog({id}))
    }

    const handleSubmitForm = _ => {
        const formData = new FormData();
        if(!title || !estimatedReadingTime || !photo || !quote || !description){
            Swal.fire({
                title: "All Fields are required",
                icon: "error",
                draggable: true
            });
            return;
        }

        formData.append("title" , title);
        formData.append("estimatedReadingTime" , Number(estimatedReadingTime));
        formData.append("photo" , photo);
        formData.append("quote" , quote);
        formData.append("description" , description);

        if(update){
            dispatch(updateBlog({id: update.id , blogData: formData})).unwrap().then(() => {
                Swal.fire({
                    title: "Blog Updated Successfully", 
                    icon: "success",
                    draggable: true
                });
                dispatch(userBlogs());
            }).then(() => {
                setTitle("");
                setEstimatedReadingTime("");
                setPhoto("");
                setQuote("");
                setDescription("");
                setUpdate(false);
            });
        } else {
            dispatch(createBlog(formData)).unwrap().then(() => {
                Swal.fire({
                    title: "Blog Created Successfully",
                    icon: "success",
                    draggable: true
                });
                dispatch(userBlogs());
            }).then(() => {
                setTitle("");
                setEstimatedReadingTime("");
                setPhoto("");
                setQuote("");
                setDescription("");
            })
        }
    }


    useEffect(() => {
        if(status === "success"){
            dispatch(userBlogs()).unwrap().then(() => {
                Swal.fire({
                    title: "Blog Deleted Successfully",
                    icon: "success",
                    draggable: true
                });
            })
        }
    },[status])


    if(!blogs) return <div className={`row g-4 ${pathname.includes("instructor") ? "px-2 px-md-4" : ""}`}>
                      {Array.from({ length: 6 }).map((_, index) => (
                        <div key={index} className="col-xl-4 col-md-6">
                          <CardSkeleton/>
                        </div>
                      ))}
                    </div>
    return (
        <div className='mt-4'>
           {blogs.length > 0 && <Row className={` g-4 ${pathname.includes("instructor") ? "px-2 px-md-4" : ""}`}>
                                    {
                                        blogs.map(blog => (
                                            <Col key={blog.id} md={6} xl={4}>
                                                <BlogCard blog={blog} profile={true} handleRemoveBlog = {handleRemoveBlog} setUpdate={setUpdate}/>
                                            </Col>
                                        ))
                                    }
                                </Row> }
            <div className={`${styles.addAndUpdate} ${!pathname.includes("instructor") ? "rounded" : ""}`}>
                {
                    update ? <h4 className='mb-4'>Update Blog</h4> : <h4 className='mb-4'>Add New Blog</h4>
                }
                <form action="" ref={formRef}>
                    <input type="text" name='title' placeholder='title' value={title} onChange={e => setTitle(e.target.value)}/>
                    <div className='d-flex flex-column flex-md-row gap-2'>
                        <input type="text" name='estimatedReadingTime' placeholder='Estimated Reading Time' value={estimatedReadingTime} onChange={e => setEstimatedReadingTime(e.target.value)}  />
                        <input type="file" name='photo' placeholder='Photo'   onChange={e => setPhoto(e.target.files[0])} />
                    </div>
                    <input type="text" name='quote' placeholder='quote' value={quote} onChange={e => setQuote(e.target.value)}/>
                    <textarea rows={7} type="text" name='description' placeholder='description' value={description} onChange={e => setDescription(e.target.value)} />
                    <div onClick={handleSubmitForm}>
                        <MainBtn text={update ? "Update Blog" : "Add Blog" }/>
                    </div>
                </form>
            </div>
        </div>
    );
}


export default MyBlogs
