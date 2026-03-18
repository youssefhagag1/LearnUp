import React, { useEffect, useState } from "react";
import { Container, Image } from "react-bootstrap";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { register } from "../../rtk/slices/auth-slice";
import AuthHeading from "../components/AuthHeading";
import styles from "../../assets/styles/Register.module.css";
import Slide1 from "../components/Slide1";
import Slide2 from "../components/Slide2";
import Slide3 from "../components/Slide3";
import authImg from "../../assets/images/auth.png"
import AuthAction from "../components/AuthAction";
import { IoMdArrowForward } from "react-icons/io";

export default function Register() {
  const auth = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { pathname } = useLocation();

  const [formState, setFormState] = useState({
    currentSlide: 0,
    gender: null,
    errors: {},
    userData: {
      first_name: "",
      last_name: "",
      email: "",
      phone: "",
      password: "",
      bio: "",
      experience: "",
      facebook: "",
      twitter: "",
      linkedin: "",
    },
  });

  const isInstructor = pathname.includes("instructor");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({
      ...prev,
      userData: { ...prev.userData, [name]: value },
      errors: { ...prev.errors, [name]: "" },
    }));
  };

  const setGender = (gender) =>
    setFormState((prev) => ({ ...prev, gender, errors: { ...prev.errors, gender: "" } }));

  const showSlide = () => {
    const { currentSlide, userData, errors, gender } = formState;
    switch (currentSlide) {
      case 0:
        return <Slide1 userData={userData} errors={errors} handleChange={handleChange} />;
      case 1:
        return (
          <Slide2
            userData={userData}
            errors={errors}
            handleChange={handleChange}
            gender={gender}
            setGender={setGender}
            isInstructor={isInstructor}
          />
        );
      default:
        return (
          <Slide3
            userData={userData}
            errors={errors}
            handleChange={handleChange}
            gender={gender}
            setGender={setGender}
          />
        );
    }
  };

  const submitData = () => {
    const { userData, gender } = formState;
    if (isInstructor) {
      dispatch(register({ userData: { ...userData, gender, role: "instructor" } }));
    } else {
      dispatch(register({ userData: { ...userData, gender } }));
    }
  };

  const validate = () => {
    const { currentSlide, userData, gender } = formState;
    const newErrors = {};

    // Slide 0 validation
    if (currentSlide === 0) {
      const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

      if (!userData.first_name.trim()) newErrors.first_name = "required";
      if (!userData.last_name.trim()) newErrors.last_name = "required";
      if (!/\S+@\S+\.\S+/.test(userData.email)) newErrors.email = "invalid";
      if (!/^01[0-9]{9}$/.test(userData.phone)) newErrors.phone = "invalid";
      if (!passwordRegex.test(userData.password)) newErrors.password = "weak";

      if (Object.keys(newErrors).length) return setFormState((prev) => ({ ...prev, errors: newErrors }));

      return setFormState((prev) => ({ ...prev, currentSlide: prev.currentSlide + 1 }));
    }

    // Slide 1 validation
    if (currentSlide === 1) {
      if (!userData.bio.trim()) newErrors.bio = "required";
      if (isInstructor && !userData.experience.trim()) newErrors.experience = "required";
      if (!isInstructor && !gender) newErrors.gender = "select";

      if (Object.keys(newErrors).length) return setFormState((prev) => ({ ...prev, errors: newErrors }));

      if (isInstructor) setFormState((prev) => ({ ...prev, currentSlide: prev.currentSlide + 1 }));
      else submitData();
    }

    // Slide 2 validation
    if (currentSlide === 2) {
      if (!userData.facebook.trim()) newErrors.facebook = "required";
      if (!userData.twitter.trim()) newErrors.twitter = "required";
      if (!userData.linkedin.trim()) newErrors.linkedin = "required";
      if (!gender) newErrors.gender = "select";

      if (Object.keys(newErrors).length) return setFormState((prev) => ({ ...prev, errors: newErrors }));

      submitData();
    }
  };

  useEffect(() => {
    console.log(auth)
    if (auth.error) {
      setFormState((prev) => ({ ...prev, errors: { ...prev.errors, email: auth.error.data.message }, currentSlide: 0 }));
    } else if (auth.data?.token) {
      if(isInstructor){
        navigate('/instructor')
      }else{
        navigate("/profile")
      }
    }
  }, [auth]);

  const { currentSlide } = formState;

  return (
    <div>
      <div className={styles.bg}>
          <Image fluid src={authImg} alt="" />
          <Image fluid src={authImg} alt="" />
      </div>
      <div className={styles.register}>
        <Container>
          <AuthHeading heading="Hi! Welcome to" text="LearnUp Online Study Center" />
          <form className="text-center mt-4">
            {showSlide()}

            {currentSlide === 0 || (isInstructor && currentSlide < 2) ? (
              <div className="d-flex justify-content-end">
                <span className={styles.next} onClick={validate}>
                  <IoMdArrowForward />
              </span>
              </div>
            ) : (
              <AuthAction action={validate} text={"Register"}/>

            )}
          </form>

          {currentSlide === 0 && (
            <div className="text-center mt-3 border-top pt-4 text-capitalize">
              <span className="text-secondary">already have an account?</span>
              <Link className="text-dark" to={ isInstructor ? "/instructor/login" :  "/login"}>
                login
              </Link>
            </div>
          )}
        </Container>
      </div>
    </div>
  );
}
