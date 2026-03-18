import React from 'react'
import styles from "../styles/EditLecture.module.css"
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import MainTitle from '../../../shared/components/MainTitle';
import LectureForm from './LectureForm';
function EditLecture(props) {
  return (
    <div>
      <Modal
      {...props}
      size="lg"
      aria-labelledby="contained-modal-title-vcenter"
      centered
    >
      <Modal.Header closeButton>
        <Modal.Title id="contained-modal-title-vcenter">
          <MainTitle title="Edit Lecture" />
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <LectureForm mode="edit" onHide={props.onHide} lectureId={props.lectureId} title={props.title} url={props?.url?.split("uploads/")[1]} />
      </Modal.Body>
    </Modal>
  
    </div>
  )
}

export default EditLecture
