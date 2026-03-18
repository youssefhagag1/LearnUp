import React, { useEffect, useRef } from 'react'
import PageHeader from '../components/PageHeader'
import { Col, Container, Row, Spinner } from 'react-bootstrap'
import styles from "../../assets/styles/Contact.module.css"
import ContactInfo from '../components/ContactInfo'
import { BsPinMapFill } from "react-icons/bs";
import { HiOutlineMailOpen } from "react-icons/hi";
import { FaPhone } from "react-icons/fa6";
import Swal from 'sweetalert2'
import { useDispatch, useSelector } from "react-redux";
import { createContact, resetContact } from '../../rtk/slices/contact-slice'
import emailRegex from '../utils/emailRegex'
function Contact() {
    const formRef = useRef(null);
    const {contact , error , loading} = useSelector(state => state.contact);
    const dispatch = useDispatch();

    useEffect(() => {
        if(contact){
            Swal.fire({
                title: "message sended Successfully",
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
        }
        
    } , [contact , error])
    const handleCreateContact = e => {
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        const subject = e.target.subject.value;
        const message = e.target.message.value;
        if(!name || !email || !subject || !message){
          Swal.fire({
            icon: "error",
            title: "Error",
            text: "All Fields Are Required",
            })
            return;
        }

        if(!emailRegex.test(email)){
            Swal.fire({
                icon: "error",
                title: "Email Error",
                text: "Invalid Email",
            })
            return;
        }
        dispatch(createContact({ name, email, subject, message }));
    }
  return (
    <div>
      <PageHeader title={"Get in Touch"} text={"Reference giving information on its origins, as well as a random Lipsum generator."}/>

      <Container className='my-5'>
        <Row className='g-4'>
            <Col md={6} lg={8} >
                <div className={`${styles.contact} py-3 rounded`}>
                    <h6 className='px-3 pb-3 mb-3'>Fillup The Form</h6>
                    <form ref = {formRef} className='px-3' onSubmit={handleCreateContact}>
                        <div className='d-flex gap-3  flex-wrap'>
                            <div className={styles.info}>
                                <label htmlFor="name">Name</label>
                                <input type="text" name='name'/>
                            </div>
                            <div className={styles.info}>
                                <label htmlFor="email">Email</label>
                                <input type="text" name='email' />
                            </div>
                        </div>
                        <div className={`${styles.info} my-3`}>
                            <label htmlFor="subject">Subject</label>
                            <input type="text" name='subject' />
                        </div>
                        <div className={styles.info}>
                            <label htmlFor="message">Message</label>
                            <textarea name="message" rows={7}></textarea>
                        </div>
                        <button  type='submit' className='border-0 mt-4  rounded-2'>
                            {loading ? <Spinner size='16'/> : "Submit Request"}
                        </button>
                    </form>
                </div>
            </Col>
            <Col md={6} lg={4}>
                <div className={`${styles.contactInfo} p-3 rounded-3`}>
                    <h5>Get In Touch</h5>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do</p>
                    <div>
                        <ContactInfo icon={<BsPinMapFill />} title={"Reach Us"} desc={"2512, New Market \n ,Eliza Road, Sincher 80 CA, Canada, USA"}/>
                        <ContactInfo icon={<HiOutlineMailOpen />} title={"Drop a Mail"} email={"LearnUp@gmail.com"}/>
                        <ContactInfo icon={<FaPhone />} title={"Call Us"} desc={"011 517 195 78"}/>

                    </div>
                </div>
            </Col>
        </Row>
      </Container>
    </div>
  )
}

export default Contact
