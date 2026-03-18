import React, { useEffect, useRef, useState } from 'react'
import { FaPlus } from 'react-icons/fa';
import styles from "../styles/AddNewCourse.module.css"
import { Container, Row, Spinner } from 'react-bootstrap';
import { MdFileUpload } from "react-icons/md";
import { useDispatch, useSelector } from 'react-redux';
import { addCourse, reset } from '../../../rtk/slices/courses-slice';
import Swal from 'sweetalert2'
import { useNavigate } from 'react-router-dom';
import CourseInput from './CourseInput';
import CourseTextarea from './CourseTextarea';
import UploadButton from './UploadButton';
import CourseSelectLevel from './CourseSelectLevel';

function AddNewCourse() {
  {}
  const navigate = useNavigate()
  const { course, error, loading } = useSelector(state => state.courses);
  const dispatch = useDispatch();
  const formRef = useRef(null);

  const [poster, setPoster] = useState(null);
  const [video, setVideo] = useState(null);

  const posterRef = useRef(null);
  const videoRef = useRef(null);


  const [formData, setFormData] = useState({
    title: "",
    category: "",
    duration: "",
    price: "",
    off: "",
    level: "beginner",
    description: "",
    whoShouldEnroll: [""],
    features: [""],
    overview: [""]
  });

  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  
  const handleArrayChange = (e, index, field) => {
    const newArray = [...formData[field]];
    newArray[index] = e.target.value;

    setFormData(prev => ({
      ...prev,
      [field]: newArray
    }));
  };

  const handleCreateCourse = (e) => {
    e.preventDefault();

    const data = new FormData();

    Object.keys(formData).forEach(key => {
      if (Array.isArray(formData[key])) {
        formData[key].forEach(item => {
          data.append(key, item);
        });
      } else {
        data.append(key, formData[key]);
      }
    });

    if (poster) data.append("poster", poster);
    if (video) data.append("video", video);

    dispatch(addCourse(data));
  };

  useEffect(() => {
    if (course !== null) {
      Swal.fire({
        title: "Course Created Successfully",
        text: "Now create course chapters!",
        icon: "success",
      }).then(result => {
        dispatch(reset());
        if (result.isConfirmed) {
          navigate(`/instructor/courses/${course.id}/edit/chapters`);
        }
      })
    }

    if (error) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: error?.data?.message || "Something went wrong",
      });
    }
  }, [course, error]);
  return (
    <div className={styles.addCourse}>
      <Container>
        <h4>Add New Course</h4>

        <form onSubmit={handleCreateCourse} ref={formRef}>

          <div>
            <CourseInput name="title" placeholder="Enter title"
              value={formData.title} handleChange={handleChange} />

            <CourseInput name="category" placeholder="Enter category"
              value={formData.category} handleChange={handleChange} />

            <CourseInput name="duration" placeholder="Enter duration"
              value={formData.duration} handleChange={handleChange} />
          </div>

          <div>
            <CourseInput name="price" placeholder="Enter price"
              value={formData.price} handleChange={handleChange} />

            <CourseInput name="off" placeholder="Enter discount"
              value={formData.off} handleChange={handleChange} />

            <CourseSelectLevel
              level={formData.level}
              handleChange={handleChange}
            />
          </div>

          <div>
            <CourseTextarea
              name="description"
              rows={5}
              placeholder="Enter description"
              value={formData.description}
              handleChange={handleChange}
            />
          </div>

          <div>
            {formData.whoShouldEnroll.map((item, index) => (
              <CourseTextarea
                key={index}
                name="whoShouldEnroll"
                value={item}
                index={index}
                last={formData.whoShouldEnroll.length}
                placeholder="Enter who should enroll"
                handleChange={(e) =>
                  handleArrayChange(e, index, "whoShouldEnroll")
                }
              />
            ))}

            <FaPlus onClick={() => {
              setFormData(prev => ({
                ...prev,
                whoShouldEnroll: [...prev.whoShouldEnroll, ""]
              }));
            }} />
          </div>

          {/* features */}
          <div>
            {formData.features.map((item, index) => (
              <CourseTextarea
                key={index}
                name="features"
                value={item}
                index={index}
                last={formData.features.length}
                placeholder="Enter feature"
                handleChange={(e) =>
                  handleArrayChange(e, index, "features")
                }
              />
            ))}

            <FaPlus onClick={() => {
              setFormData(prev => ({
                ...prev,
                features: [...prev.features, ""]
              }));
            }} />
          </div>

          {/* overview */}
          <div>
            {formData.overview.map((item, index) => (
              <CourseTextarea
                key={index}
                name="overview"
                value={item}
                index={index}
                last={formData.overview.length}
                placeholder="Enter overview"
                handleChange={(e) =>
                  handleArrayChange(e, index, "overview")
                }
              />
            ))}

            <FaPlus onClick={() => {
              setFormData(prev => ({
                ...prev,
                overview: [...prev.overview, ""]
              }));
            }} />
          </div>

          <Row className='mb-5 g-3'>
            <UploadButton
              name="poster"
              title="poster"
              value={poster?.name || ""}
              setFile={setPoster}
              inputRef={posterRef}
            />

            <UploadButton
              name="video"
              title="intro"
              value={video?.name || ""}
              setFile={setVideo}
              inputRef={videoRef}
            />
          </Row>

          <button className={`${styles.create} d-flex align-items-center gap-4`}>
            {
              loading
                ? <Spinner />
                : <div><span>Create Course</span> <MdFileUpload /></div>
            }
          </button>

        </form>
      </Container>
    </div>
  )
}

export default AddNewCourse
