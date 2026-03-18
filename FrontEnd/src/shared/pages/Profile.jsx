import { NavLink , Outlet, useNavigate } from "react-router-dom";
import PageTitle from "../../apps/web/components/PageTitle";
import { Container , Row , Col, Offcanvas, Image } from "react-bootstrap";
import styles from "../../assets/styles/profile.module.css"
import { useDispatch, useSelector } from "react-redux";
import { studentCourses } from "../../rtk/slices/student-slice";
import Spinner from "../components/Spinner";
import { useEffect, useState } from "react";
import { fetchProfile } from "../../rtk/slices/profile-slice";
import { CiEdit, CiLogout } from "react-icons/ci";
import { logout } from "../../rtk/slices/auth-slice";
import Cookies from "js-cookie"
import { MdSlowMotionVideo } from "react-icons/md";
import { BsLayerForward } from "react-icons/bs";
import { MdOutlineSupportAgent } from "react-icons/md";
import { FaLock } from "react-icons/fa6";

function Profile() {
    const navigate = useNavigate();
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    const {user , loading} = useSelector(state => state.profile);
    const dispatch = useDispatch();
    useEffect(() => { 
        dispatch(studentCourses());
        dispatch(fetchProfile());
    } , [])
    const handleLogout = _ => { dispatch(logout()); Cookies.remove("token"); navigate("/") };
    const activeNavLink = ({isActive}) => ({
    backgroundColor : isActive ? "color-mix(in srgb, var(--maincolor), transparent 90%)" : "",
    color : isActive ? "var(--maincolor)": ""
  })
    if (!user) return <div class="spinner"><Spinner/></div>
const aside = <div className='p-3 border bg-white rounded'>
                            <div className={` pb-3 mb-3 ${styles.info}`}>
                                <Image src={user.avatar} fluid roundedCircle className='shadow-sm'/>
                                <h5 className='mt-2'>{user.full_name}</h5>
                            </div>
                            <div className={styles.chooeses}>
                                    <NavLink style={activeNavLink}  to={"edit"}>
                                    <CiEdit />
                                    <span>Edit Profile</span>
                                    </NavLink>
                                    <NavLink end   style={activeNavLink} to={"."}>
                                        <MdSlowMotionVideo />
                                        <span>Enrolled Courses</span>
                                    </NavLink>
                                    <NavLink style={activeNavLink}  to={"blogs"}>
                                        <BsLayerForward />
                                        <span>
                                            Posted Blogs
                                        </span>
                                    </NavLink>
                                    <NavLink style={activeNavLink}  to={"help"}>
                                        <MdOutlineSupportAgent />
                                        <span>
                                            Help & Support
                                        </span>
                                    </NavLink>
                                    {
                                        !user.twoFactorEnabled &&  <NavLink style={activeNavLink} to={"enable2fa"}>
                                        <FaLock />
                                        <span>
                                            Enable 2FA
                                        </span>
                                    </NavLink>
                                    }
                               
                                <div className={styles.logout} onClick={handleLogout}>
                                    <CiLogout />
                                    <span>logout</span>
                                </div>
                            </div>
                </div>

  return (
    <div>
      <PageTitle title="Profile" />

      <Container>
                <Row className='my-5 '>
                    <Col lg={3} className={`d-none d-lg-block   ${styles.navigatorSide}`}>
                        {aside}
                    </Col>
                    <Col xs={12} lg={9}  className=''>
                    <div className='d-block d-lg-none'>
                        <button onClick={handleShow} className={`${styles.menu} py-2 rounded-pill mb-4`}>Menu</button>
                        <Offcanvas show={show} onHide={handleClose}>
                            <Offcanvas.Header closeButton>
                            <Offcanvas.Title>Menu</Offcanvas.Title>
                            </Offcanvas.Header>
                            <Offcanvas.Body>
                                {aside}
                            </Offcanvas.Body>
                        </Offcanvas>
                    </div>
                    <Outlet/>
                    </Col>
                </Row>
            </Container>
    </div>
  );
}

export default Profile;




