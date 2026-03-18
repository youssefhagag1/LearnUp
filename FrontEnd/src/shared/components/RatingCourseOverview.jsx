import React from 'react'
import Rate from "./Rate"
import RatingCourseOverviewStyles from "../../assets/styles/RatingCourseOverview.module.css"
const ratePercent = (percent) => {
  let percentBox = [];

  for (let i in percent) {
    if (percent[i] === 0) continue;

    const hue = percent[i] * 1.2; 

    let box = (
      <div className="col-md-6" key={i}>
        <span className={`text-capitalize ${RatingCourseOverviewStyles.star}`}>
          {i} star
        </span>

        <div className={RatingCourseOverviewStyles.progress}>
          <span
            style={{
              "--percent": percent[i],
              "--hue": hue
            }}
          ></span>

          <span>{percent[i]}%</span>
        </div>
      </div>
    );

    percentBox.push(box);
  }

  return percentBox.reverse();
};

function RatingCourseOverview({rate , percent}) {
    
  return (
    <div className={`${RatingCourseOverviewStyles.rate} d-flex gap-5 justify-content-between align-items-center flex-md-row flex-column rounded-2`}>
      <div className='text-center '>
        <span className='d-block  display-2 fw-bold'>{rate}</span>
        <span>out of 5.0</span>
        <Rate rate={rate}/>
      </div>
      <div className='row g-4'>
        {ratePercent(percent)}
      </div>
    </div>
  )
}

export default RatingCourseOverview
