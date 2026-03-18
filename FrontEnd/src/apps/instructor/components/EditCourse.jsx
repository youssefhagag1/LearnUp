import React, { useEffect, useState } from "react";
import styles from "../styles/EditCourse.module.css";
import {
  NavLink,
  Outlet,
  useLocation,
  useParams,
  useNavigate,
} from "react-router-dom";
import { BiSolidVideos } from "react-icons/bi";
import { CiEdit } from "react-icons/ci";
import { TfiVideoClapper } from "react-icons/tfi";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchPublicCourse,
  reset,
  getChapters,
} from "../../../rtk/slices/courses-slice";
import Button from "react-bootstrap/Button";
import Offcanvas from "react-bootstrap/Offcanvas";
import { IoSettingsOutline } from "react-icons/io5";
import Accordion from "react-bootstrap/Accordion";
import { HiMiniDocumentPlus } from "react-icons/hi2";
import { Placeholder } from "react-bootstrap";

const activeNavLink = ({ isActive }) => ({
  backgroundColor: isActive ? "var(--maincolor)" : "",
  color: isActive ? "#fff" : "#000",
});

function EditCourse() {
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();
  const dispatch = useDispatch();

  const { course, chapters } = useSelector(
    (state) => state.courses
  );

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const isChaptersRoute = location.pathname.includes("chapters");

  useEffect(() => {
    dispatch(fetchPublicCourse({ id }));
  }, [dispatch, id]);

  useEffect(() => {
    dispatch(getChapters({ id }));
  }, [dispatch, id]);

  useEffect(() => {
    return () => dispatch(reset());
  }, []);

  useEffect(() => {
    handleClose();
  }, [location.pathname]);

  const getMenu = () => (
    <nav className={styles.nav}>
      {/* Update */}
      <NavLink
        end
        style={activeNavLink}
        to={"."}
      >
        <CiEdit />
        <span>Update</span>
      </NavLink>

      {/* Chapters */}
      <Accordion
        activeKey={isChaptersRoute ? "0" : null}
        className={styles.accordion}
      >
        <Accordion.Item eventKey="0">
          <Accordion.Header
            onClick={() => navigate("chapters")}
          >
            <TfiVideoClapper />
            <span>Chapters</span>
          </Accordion.Header>

          <Accordion.Body>
            <NavLink to={"chapters/."} end style={activeNavLink}>
              <HiMiniDocumentPlus size={18}/>
              <span>Add New Chapter</span>
            </NavLink>
            {chapters?.map((chapter) => (
              <NavLink
                key={chapter.id}
                style={activeNavLink}
                to={`chapters/${chapter._id}`}
              >
                <BiSolidVideos />
                <span>{chapter?.title}</span>
              </NavLink>
            ))}
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>
    </nav>
  );

  if (!chapters) return null;

  return (
    <div className="d-flex">
      {/* Desktop */}
      <div className={`${styles.navLarge} d-none d-md-block`}>
        <h3 className="text-capitalize border-bottom">
          {course?.title ||
           <Placeholder as="p" animation="glow">
              <Placeholder xs={12} bg="primary"  />
            </Placeholder>}
        </h3>
        {getMenu()}
      </div>

      {/* Mobile */}
      <div className={`d-block d-md-none ${styles.offcanvas}`}>
        <Button
          variant="primary"
          onClick={handleShow}
          className={styles.offcanvasBtn}
        >
          <IoSettingsOutline />
        </Button>

        <Offcanvas show={show} onHide={handleClose}>
          <Offcanvas.Header
            closeButton
            className="border-bottom mb-3"
          >
            <h3 className="text-capitalize mb-0">
              {course?.title ||
              <Placeholder as="p" className="mb-0" animation="glow">
                <Placeholder xs={12} bg="primary"  />
              </Placeholder>}
            </h3>
          </Offcanvas.Header>

          <Offcanvas.Body className="ps-0">
            {getMenu()}
          </Offcanvas.Body>
        </Offcanvas>
      </div>

      {/* Child Routes */}
      <div className={styles.childs}>
        <Outlet />
      </div>
    </div>
  );
}

export default EditCourse;