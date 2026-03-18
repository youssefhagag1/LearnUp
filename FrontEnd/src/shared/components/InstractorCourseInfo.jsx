import React, { useEffect, useState } from "react";
import InstractorCourseInfoStyles from "../../assets/styles/InstractorCourseInfo.module.css";
import { FaCheckCircle } from "react-icons/fa";
import { Image } from "react-bootstrap";
import { BsBasket2 } from "react-icons/bs";
import { useDispatch, useSelector } from "react-redux";
import { enroll } from "../../rtk/slices/payment-slice";
import { addToCart} from "../../rtk/slices/cart-slice";
import { enrollFree } from "../../rtk/slices/enrollment-slice";
import Cookies from "js-cookie"
import { useLocation, useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
function InstractorCourseInfo({isInstructor, inCart }) {
  const {course} = useSelector(state => state.courses);
  const {url , error} = useSelector(state => state.payment);
  const dispatch = useDispatch();
  const token = Cookies.get("token");
  const navigate = useNavigate();
  const location = useLocation();
  const {id} = useParams();
  useEffect(() => {
    if(url){
      window.location.href = url;
    }else if(error){
      console.log(error)
    }
  } , [url]);
  const handelEnroll = _ => {
    if(token){
        if(course.price === 0){
          dispatch(enrollFree({id : course.id}));
        }else{
          dispatch(enroll({ courseIds: [course.id] }))
        }
    }else{
      navigate("/login", {
        state: { from: location.pathname }
      });
    }

  }

  const handleAddToCart = () => {
    dispatch(addToCart({courseId : id}));
    Swal.fire({
      icon: 'success',
      title: 'Added to Cart!',
      text: `${course.title} has been added to your cart`,
      confirmButtonText: 'Continue Shopping',
      showCancelButton: true,
      cancelButtonText: 'Go to Cart',
     
    }).then((result) => {
      if (result.isDismissed && result.dismiss === Swal.DismissReason.cancel) {
        navigate('/cart');
      }
    });
  }

 if(!course) return null; 
  return (
    <div className={`${InstractorCourseInfoStyles.InstractorCourseInfo} bg-white shadow py-3 rounded-2`}>
      <div className="d-flex px-4 align-items-center gap-3 pb-3 mb-4">
        <Image src={course.instructor.avatar} fluid />
        <div className={InstractorCourseInfoStyles.info}>
          <h4>{course.instructor.full_name}</h4>
          <p className="m-0">{course.instructor.specialization}</p>
        </div>
      </div>

      <div className={`px-4 mb-3 ${InstractorCourseInfoStyles.price}`}>
        <span>{course.off}% off</span>
        <span>{course.price == 0 ? "Free" : `$${course.price}`}</span>
      </div>

      <div className={`${InstractorCourseInfoStyles.features} mb-3 px-4`}>
        <span className="mb-2 d-block">Course Features</span>
        <ul className="list-unstyled">
          {course.features.map((feature) => (
            <li key={feature} className="d-flex align-items-center gap-2 mb-2">
              <FaCheckCircle />
              <p className="mb-0">{feature}</p>
            </li>
          ))}
        </ul>
      </div>

      {
        !isInstructor && <div className={`px-3 ${InstractorCourseInfoStyles.btns}`}>
        {
          !inCart && course.price !== 0 && <button 
          className="d-flex mb-3 align-items-center px-4 py-2 rounded-pill w-100 gap-2 justify-content-center"
          onClick={handleAddToCart}
        >
          <BsBasket2 />
          <span className="text-capitalize">Add to cart</span>
        </button>
        }

        <button
          onClick={ handelEnroll} 
          className="d-flex align-items-center px-4 py-2 rounded-pill w-100 gap-2 justify-content-center"
        >
          <span className="text-capitalize">Enroll Now</span>
        </button>

      </div>
      }
    </div>
  );
}

export default InstractorCourseInfo;
