import { Image } from "react-bootstrap";
import styles from "../../assets/styles/BlogComments.module.css";
import MainBtn from "../components/MainBtn";
import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { addComment } from "../../rtk/slices/comment-slice";
import { MdEditNote } from "react-icons/md";
import { FaRegTrashCan } from "react-icons/fa6";
import Swal from "sweetalert2";
import { getBlog } from "../../rtk/slices/blog-slice";
import { useLocation, useNavigate } from "react-router-dom";
import Cookies from "js-cookie"
function BlogComments({ id, comments, handleDeleteComment, handleUpdateComment }) {
  const token = Cookies.get("token");
  const navigate = useNavigate();
  const location = useLocation();
  const [comment, setComment] = useState("");
  const [updateComment, setUpdateComment] = useState(null);
  const [openMenuId, setOpenMenuId] = useState(null);

  const commentRef = useRef(null);
  const dispatch = useDispatch();

  const handleAddComment = (e) => {
    e.preventDefault();
    if(token){
      if (!comment) return;
    dispatch(addComment({ id, description: comment })).unwrap().then(() => {
        setComment("");
        dispatch(getBlog({ id }));
    }).then(() => {
        Swal.fire("Added!", "Comment added successfully", "success");
    });
    }else{
      navigate("/login" , {state : {from : location.pathname}})
    }
  };

  useEffect(() => {
    if (updateComment) {
      setComment(updateComment.description);
      commentRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [updateComment]);

  return (
    <div className={styles.comments}>
      {comments.length > 0 && (
        <div className={styles.data}>
          <h3>{comments.length.toString().padStart(2, "0")} Comment</h3>

          {comments.map((item) => (
            <div
              className={`${styles.comment} gap-4 mb-4 d-flex align-items-start position-relative`}
              key={item._id}
            >
              <Image src={item.user.avatar} />
              <div className="d-flex justify-content-between align-items-start w-100">
                <div>
                  <h6>
                    {item.user.first_name} {item.user.last_name}
                  </h6>
                  <p className={`${styles.date} mt-1`}>
                    {new Date(item.createdAt).toDateString()}
                  </p>
                  <p className={styles.description}>{item.description}</p>
                </div>

                {item.maniuplate && (
                  <>
                    <button
                      className={styles.maniupulate}
                      onClick={() =>
                        setOpenMenuId(openMenuId === item._id ? null : item._id)
                      }
                    >
                      ...
                    </button>

                    {openMenuId === item._id && (
                      <div
                        className={`${styles.maniupulateActions} p-2 rounded-2 shadow`}
                      >
                        <button
                          className={styles.edit}
                          onClick={() => {
                            setUpdateComment(item);
                            setOpenMenuId(null);
                          }}
                        >
                          <MdEditNote size={20} />
                          <span>Edit</span>
                        </button>

                        <button
                          className={styles.delete}
                          onClick={() => {
                            handleDeleteComment(item._id);
                            setOpenMenuId(null);
                          }}
                        >
                          <FaRegTrashCan size={18} />
                          <span>Delete</span>
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className={styles.addComment} ref={commentRef}>
        <h3>{updateComment ? "Edit Comment" : "Post Comment"}</h3>

        <form className="d-flex gap-3 flex-column">
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={6}
            placeholder="Type Your Comment..."
          />

          <div
            onClick={(e) => {
              updateComment
                ? handleUpdateComment(updateComment._id, comment)
                : handleAddComment(e);
              setUpdateComment(null);
            }}
          >
            <MainBtn text="Submit Comment" />
          </div>
        </form>
      </div>
    </div>
  );
}

export default BlogComments;
