import React, { useEffect, useState } from 'react'
import CourseReviewsStyles from "../../assets/styles/CourseReviews.module.css"
import ClientReviwe from '../../apps/web/components/ClientReviwe';
import Heading from "./Heading"
import { useDispatch, useSelector } from 'react-redux';
import crying from "../../assets/images/crying.png";
import sad from "../../assets/images/sad-face.png";
import neutral from "../../assets/images/neutral-face.png";
import happy from "../../assets/images/happy-face.png";
import smile from "../../assets/images/smile.png";
import MainBtn from './MainBtn';
import { addReview } from '../../rtk/slices/review-slice';
import RatingCourseOverview from "./RatingCourseOverview"
import Swal from 'sweetalert2';
import { studentCourse } from '../../rtk/slices/courses-slice';
import { resetReviewState } from '../../rtk/slices/review-slice';

const rating = [
  {rate:5,image:smile},
  {rate:4,image:happy},
  {rate:3,image:neutral},
  {rate:2,image:sad},
  {rate:1,image:crying},
]

function CourseReviews() {
  const {course , error , loading} = useSelector(state => state.courses);
  const [rate , setRate] = useState(0);
  const [review , setReview] = useState("");
  const {success} = useSelector(state => state.review);
  const dispatch = useDispatch();
  const handelSubmit = _ => {
    if(!rate || !review) return null;
    dispatch(addReview({ reviewData: { course_id: course._id, rate, comment: review } }));
}
useEffect(() => {
  if (success) {
    dispatch(studentCourse({ id: course._id }));

    Swal.fire({
      icon: 'success',
      title: 'Review added successfully',
      text: 'Thanks for your feedback!',
      timer: 2000,
      showConfirmButton: false,
    });

    setRate(0);
    setReview("");

    dispatch(resetReviewState()); 
  }
}, [success, dispatch, course?._id]);


const finallReviwes =
  course.reviwes.length > 6
    ? [...course.reviwes].reverse().slice(0, 6)
    : course.reviwes;

  return (
    <div>
      {
        finallReviwes.length > 0 && <div>
          <RatingCourseOverview rate = {course.rate} percent={course.rate_persents}/>
      <div className={CourseReviewsStyles.reviews}>
        <Heading text={`item reviews - ${course.reviwes.length}`}/>
        {
          finallReviwes.map(reviwe => (
            <div>
              <ClientReviwe reviwe={reviwe}/>
            </div>
          ))
        }
      </div>
        </div>
      }

      {
        course.allow_review && <div className={`${CourseReviewsStyles.submitReviwe} bg-white p-4 rounded-2 my-4`}>
        <Heading text="Submit reviwe"/>
        <div className='d-flex flex-column gap-2 mb-3'>
          <label htmlFor="review">Review</label>
          <textarea name="review" rows={8} onChange={(e) => setReview(e.target.value)} value={review} placeholder='Review' className='p-2 rounded-1'></textarea>
        </div>
        <div className='my-4'>
          <label htmlFor="rating">Rating</label>
          <div className={`d-flex justify-content-center  py-5 rounded-2 gap-3 mt-2 ${CourseReviewsStyles.ratings}`}>
            {rating.map(r => (
              <img onClick={() => setRate(r.rate)} key={r.rate} src={r.image} className={r.rate === rate ? "border border-3 border-success rounded-circle" : ""} alt={r.rate} />
            ))
            }
          </div>
        </div>
        <div onClick={handelSubmit}>
          <MainBtn text="Submit Reviwe"/>
        </div>
      </div>
      }


    </div>
  )
}

export default CourseReviews
