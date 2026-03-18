import React from 'react'
import { Container, Image } from 'react-bootstrap'
import Rose from '../../../shared/components/Rose'
import whyLearnUpStyles from "../styles/WhyLearnUp.module.css"
import whyLearnUpImage from "../../../assets/images/whyLearnUp.png"
import { Link } from 'react-router-dom'
import Cookies from "js-cookie"
function WhyLearnUp() {
    const token = Cookies.get("token")
  return (
    <div>
      <Container className={whyLearnUpStyles.whyLearnUp}>
        <div className='d-flex  justify-content-between align-items-center flex-column flex-lg-row gap-5'>
                <div >
                    <h6>
                        Why LearnUp <br/> Learning Platform?
                    </h6>
                    <p>We’re developing an innovative Bootstrap-powered UI Kit tool designed specifically for developers, engineers, full-stack developers, and digital agencies.</p>
                    <p>You made all the required mock ups for commissioned layout, got all the approvals, built a tested code base or had them built, you decided on a content management system, got a license for it or adapted open source software for your client's needs.</p>
                    <div className='row g-4 my-4'>
                        <div className='col-md-6 d-flex align-items-center gap-2'>
                            <Rose/>
                            <span>Wide Range of Courses</span>
                        </div>
                        <div className='col-md-6 d-flex align-items-center gap-2'>
                            <Rose/>
                            <span>Cost-Effective</span>
                        </div>
                        <div className='col-md-6 d-flex align-items-center gap-2'>
                            <Rose/>
                            <span>Global Networking</span>
                        </div>
                        <div className='col-md-6 d-flex align-items-center gap-2'>
                            <Rose/>
                            <span>Get Certificate</span>
                        </div>
                    </div>
                    {
                        !token && <Link to={"/register"} className='text-decoration-none text-center text-white  mt-5 d-block rounded-pill'>Create an Account</Link>
                    }
                </div>
                <div >
                    <Image src={whyLearnUpImage} alt="Why LearnUp" fluid className={whyLearnUpStyles.whyLearnUpImage}/>

                </div>
        </div>
      </Container>
    </div>
  )
}

export default WhyLearnUp
