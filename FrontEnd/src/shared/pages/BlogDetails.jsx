import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getBlog, trendingBlogs } from "../../rtk/slices/blog-slice";
import { useParams } from "react-router-dom";
import Spinner from "../components/Spinner";
import { Col, Container, Row } from "react-bootstrap";
import BlogInfo from "../components/BlogInfo";
import BlogUser from "../components/BlogUser";
import BlogComments from "../components/BlogComments";
import Swal from "sweetalert2";
import { deleteComment, updateComment } from "../../rtk/slices/comment-slice";
import TrendingBlogs from "../components/TrendingBlogs";
import styles from "../../assets/styles/BlogDetails.module.css";
import PageHeader from "../components/PageHeader";
function BlogDetails() {
  const { id } = useParams();
  const { blog } = useSelector((state) => state.blogs);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getBlog({ id }));
    dispatch(trendingBlogs());
  }, [dispatch, id]);

  const handleDeleteComment = (commentId) => {
    dispatch(deleteComment({ id: commentId }))
      .unwrap()
      .then(() => {
        dispatch(getBlog({ id }));
        Swal.fire("Deleted!", "Comment deleted successfully", "success");
      });
  };

  const handleUpdateComment = (commentId, description) => {
    if (!description) {
      Swal.fire("Error", "Comment description is required", "error");
      return;
    }

    dispatch(updateComment({ id: commentId, description }))
      .unwrap()
      .then(() => {
        dispatch(getBlog({ id }));
        Swal.fire("Updated!", "Comment updated successfully", "success");
      });
  };

  if (!blog)
    return (
      <div className="spinner">
        <Spinner />
      </div>
    );

  return (
    <div>
     <PageHeader title={"How to Stay Motivated While Learning from Home"}/>

      <Container className="my-5">
        <Row>
          <Col xl={8} className="d-flex flex-column gap-4">
            <BlogInfo blog={blog} />
            <BlogUser user={blog.user} />
            <BlogComments
              comments={blog.comments}
              id={id}
              handleDeleteComment={handleDeleteComment}
              handleUpdateComment={handleUpdateComment}
            />
          </Col>
          <Col xl={4} className={styles.trendingCol}>
            <TrendingBlogs/>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default BlogDetails;
