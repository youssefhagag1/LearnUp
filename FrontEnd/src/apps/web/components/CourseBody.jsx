import React, { useEffect, useRef, useState } from 'react'
import CourseBodyStyles from "../styles/CourseBody.module.css"
import { Container } from 'react-bootstrap'
import Intro from '../../../shared/components/Intro'
import InstractorCourseInfo from '../../../shared/components/InstractorCourseInfo';
import { NavLink, Outlet } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getCart } from '../../../rtk/slices/cart-slice';
import Spinner from '../../../shared/components/Spinner';
function CourseBody({course}) {
  const {cart} = useSelector(state => state.cart);
  const [courseInCart , setCourseInCart] = useState(null);
  const {enrolled} = useSelector(state => state.enrollment);
  const dispatch = useDispatch();
   useEffect(() => {
      dispatch(getCart());
    } , [])
  
    useEffect(() => {
      const id = course.id;
      if(cart){
        setCourseInCart(cart.courses.some(course => course.id === id));
      }
    } , [cart])
  const activeNavLink = ({isActive}) => ({
    backgroundColor : isActive ? "var(--maincolor)" : "#fff",
    color : isActive ? "#fff" : "color: color-mix(in srgb, var(--inversecolor), transparent 10%)"
  })
  if(courseInCart === null) return <div className='spinner'><Spinner/></div>;
  const {introduction,
    category,
    rate,
    instructor: { full_name, avatar } } = course;
    return (
    <div className={CourseBodyStyles.courseBody}>
      <Container>
        <div className='row  g-4 '>
          <div className={enrolled === true ? "col-lg-12" : "col-lg-8"}>
            {
              !enrolled && <Intro/>
            }
            <nav className={`${CourseBodyStyles.nav} justify-content-center justify-content-md-start`}>
              <NavLink end style={activeNavLink}  to={""}>overview</NavLink>
              <NavLink style={activeNavLink} to={"circullum"}>circullum</NavLink>
              <NavLink style={activeNavLink} to={"instructor"}>instructor</NavLink>
              <NavLink style={activeNavLink} to={"reviews"}>reviews</NavLink>
            </nav>
            <Outlet/>
          </div>
          {enrolled === false && <div className={`col-lg-4 ${CourseBodyStyles.instructorCard}`}>
            <InstractorCourseInfo inCart={courseInCart}/>
          </div>}
        </div>
      </Container>
    </div>
  )
}

export default CourseBody
