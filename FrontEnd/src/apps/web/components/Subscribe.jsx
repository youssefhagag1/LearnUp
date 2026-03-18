import React, { useEffect, useRef } from 'react'
import SubscribeStyles from '../styles/Subscribe.module.css';
import { Container, Spinner } from 'react-bootstrap';
import MainTitle from '../../../shared/components/MainTitle';
import MainTitleDesc from '../../../shared/components/MainTitleDesc';
import { useDispatch, useSelector } from 'react-redux';
import Swal from 'sweetalert2';
import emailRegex from '../../../shared/utils/emailRegex';
import {createSubscribtion, resetContact } from "../../../rtk/slices/subscribe-slice";
function Subscribe() {
  const {subscribe , loading , error} = useSelector(state => state.subscribe);
  const dispatch = useDispatch();
  const formRef = useRef(null);
  useEffect(() => {
    if(subscribe){
      Swal.fire({
        title: "Subscribed Successfully",
        icon: "success",
        draggable: true
        })
        .then(() => formRef.current.reset())
        .then(() => dispatch(resetContact()))
    }
    if(error){
      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.data.message,
      })
      return
    }
  } , [subscribe , error])

  const handleCreateSubscribtion = e => {
    e.preventDefault();
    const email = e.target.email.value;
    if(!email){
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Email is required",
      })
      return;
    }
    if(!emailRegex.test(email)){
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Email is Invalid",
      })
      return;
    }
    dispatch(createSubscribtion({email}))
  }

  
  return (
    <div className={SubscribeStyles.subscribe}>
      <Container>
        <div>
            <MainTitle title={"Join Thousand of Happy Students!"} white={true}/>
            <MainTitleDesc desc={"Subscribe our newsletter & get latest news and updation!"} light={true}/>
        </div>
        <form ref={formRef}  className=' mx-auto mt-5' onSubmit={handleCreateSubscribtion}>
            <input type="text" name='email' className='rounded-pill border-0' placeholder={"your email address"} />
            <button type='submit' className='rounded-pill border-0'>
              {
                loading ? <Spinner/> : <span>Get Started</span>
              }
            </button>
        </form>
      </Container>
    </div>
  )
}

export default Subscribe
