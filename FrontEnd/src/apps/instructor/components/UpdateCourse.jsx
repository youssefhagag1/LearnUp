import React, { useEffect, useRef, useState } from "react";
import styles from "../styles/UpdateCourse.module.css";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { fetchPublicCourse, updateCourse } from "../../../rtk/slices/courses-slice";
import CourseInput from "./CourseInput";
import CourseTextarea from "./CourseTextarea";
import UploadButton from "./UploadButton";
import CourseSelectLevel from "./CourseSelectLevel";
import { Row, Spinner } from "react-bootstrap";
import { MdFileUpload } from "react-icons/md";
import Swal from 'sweetalert2'
import LocalSpinner from '../../../shared/components/Spinner';

function UpdateCourse() {
  const [posterFile, setPosterFile] = useState(null);
  const [videoFile, setVideoFile] = useState(null);

  const posterRef = useRef(null);
  const videoRef = useRef(null);

  const { id } = useParams();
  const { course, loading } = useSelector((state) => state.courses);

  const [localCourse, setLocalCourse] = useState(null);
  const dispatch = useDispatch();


  useEffect(() => {
    if (course) {
      setLocalCourse(course);
    }
  }, [course]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLocalCourse((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleArrayChange = (e, field, index) => {
    const { value } = e.target;

    setLocalCourse((prev) => {
      const updatedArray = [...prev[field]];
      updatedArray[index] = value;

      return {
        ...prev,
        [field]: updatedArray,
      };
    });
  };

  const handleUpdateCourse = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    // normal fields
    Object.keys(localCourse).forEach((key) => {
      if (
        key !== "whoShouldEnroll" &&
        key !== "features" &&
        key !== "overview" &&
        key !== "introduction"
      ) {
        formData.append(key, localCourse[key]);
      }
    });

    // arrays
    localCourse.whoShouldEnroll?.forEach((item) =>
      formData.append("whoShouldEnroll", item)
    );

    localCourse.features?.forEach((item) =>
      formData.append("features", item)
    );

    localCourse.overview?.forEach((item) =>
      formData.append("overview", item)
    );

    // files
    if (posterFile) formData.append("poster", posterFile);
    if (videoFile) formData.append("video", videoFile);

    try{
      await dispatch(updateCourse({ id, course: formData })).unwrap();

      await dispatch(fetchPublicCourse({ id }));

      Swal.fire({
        title: "Course Updated Successfully",
        icon: "success",
      });

    }catch(err){
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: err.data.message,
    });
    }
  };


  if (!localCourse) return <div className="vh-100 d-flex justify-content-center align-items-center">
    <LocalSpinner/>
  </div>;


  return (
    <div className={styles.course}>
      <form onSubmit={handleUpdateCourse}>
        <div>
          <CourseInput
            name="title"
            placeholder="Enter Title"
            value={localCourse.title}
            handleChange={handleChange}
          />

          <CourseInput
            name="category"
            placeholder="Enter Category"
            value={localCourse.category}
            handleChange={handleChange}
          />

          <CourseInput
            name="duration"
            placeholder="Enter Duration"
            value={localCourse.duration}
            handleChange={handleChange}
          />
        </div>

        <div>
          <CourseInput
            name="price"
            placeholder="Enter Price"
            value={localCourse.price}
            handleChange={handleChange}
          />

          <CourseInput
            name="off"
            placeholder="Enter Discount"
            value={localCourse.off}
            handleChange={handleChange}
          />

          <CourseSelectLevel
            level={localCourse.level}
            handleChange={handleChange}
          />
        </div>

        <div>
          <CourseTextarea
            name="description"
            rows={5}
            placeholder="Enter Description"
            value={localCourse.description}
            handleChange={handleChange}
          />
        </div>

        {/* arrays */}
        {["whoShouldEnroll", "features", "overview"].map((field) => (
          <div key={field}>
            {localCourse[field]?.map((item, index) => (
              <CourseTextarea
                key={index}
                name={field}
                value={item}
                placeholder={`Enter ${field}`}
                handleChange={(e) =>
                  handleArrayChange(e, field, index)
                }
              />
            ))}
          </div>
        ))}

        <Row className="mb-5 g-4">
          <UploadButton
            name="poster"
            title="Poster"
            value={
              posterFile?.name ||
              localCourse?.introduction?.poster?.split("uploads/")[1]
            }
            setFile={setPosterFile}
            inputRef={posterRef}
          />

          <UploadButton
            name="video"
            title="Intro"
            
            value={
              
              videoFile?.name ||
              localCourse?.introduction?.video?.split("uploads/")[1]
            }
            setFile={setVideoFile}
            inputRef={videoRef}
          />
        </Row>
        <button className={`${styles.create} d-flex align-items-center gap-4`}>
          {loading ? (
            <Spinner />
          ) : (
            <>
              <span>Update Course</span>
              <MdFileUpload />
            </>
          )}
        </button>
      </form>
    </div>
  );
}

export default UpdateCourse;
