import React, { useEffect } from 'react'
import styles from "../styles/Chapter.module.css"
import UpdateChapterForm from './UpdateChapterForm'
import { useSelector, useDispatch } from 'react-redux';
import { deleteChapter, getChapter, reset } from '../../../rtk/slices/chapters-slice';
import { NavLink,  Outlet,  useNavigate, useParams } from 'react-router-dom';
import { Col, Container, Row } from 'react-bootstrap';
import MainTitle from '../../../shared/components/MainTitle';
import Swal from 'sweetalert2'
import { BiPlus } from 'react-icons/bi';
import Spinner from "../../../shared/components/Spinner"

function Chapter() {
  
  const {chapter} = useSelector(state => state.chapters);
  const dispatch = useDispatch();
  const { chapterId } = useParams();
  const navigate = useNavigate();
    const activeNavLink = ({isActive}) => ({
    backgroundColor : isActive ? "var(--maincolor)" : "",
    color : isActive ? "#fff" : "color: color-mix(in srgb, var(--inversecolor), transparent 10%)"
  })
  useEffect(() => {
    dispatch(getChapter({ id: chapterId }));
    return () => {
      dispatch(reset());
    };
  }, [dispatch, chapterId]);


  const handleDeleteChapter = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(deleteChapter({ id: chapterId })).unwrap().then(() => {
        }).then(() => navigate("/instructor/courses") ).then(() => {
        Swal.fire({
          title: "Deleted!",
          text: "Your chapter has been deleted.",
          icon: "success"
        });
      }
        )}
    });
  }
  if (!chapter) return <div className='d-flex justify-content-center align-items-center vh-100'>
    <Spinner/>
  </div>;
  return (
    <div className={styles.chapter}>
      <Container>
      <Row className="align-items-center justify-content-between g-3" >
        <Col lg={6} >
          <UpdateChapterForm />
        </Col>
        <Col lg={6} >
        <div className={styles.deleteChapter}>
            <MainTitle title="Delete Chapter"  left={true} white={true}/>
          <span>Important Notes</span>
          <ul className='list-unstyled mb-4'>
            <li>Deleting this chapter will also delete all its lessons.</li>
          </ul>
          <button onClick={handleDeleteChapter}>Delete</button>
        </div>
        </Col>
      </Row>
      <div className={styles.nav}>
        <NavLink end style={activeNavLink} to={"."}>View Lectures</NavLink>
        <NavLink style={activeNavLink} to={"add-lecture"} className="d-flex align-items-center gap-1">
          <span>Add New Lecture</span>
          <BiPlus size={18}/>
        </NavLink>
      </div>
      <Outlet/>
    </Container>
    </div>
  );
}

export default Chapter;
