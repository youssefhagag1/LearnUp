import React, { useEffect, useRef, useState } from 'react';
import loginStyles from "../../assets/styles/login.module.css";
import { Container, Image } from 'react-bootstrap';
import AuthHeading from '../components/AuthHeading';
import { useDispatch, useSelector } from 'react-redux';
import { googleAuth, login } from '../../rtk/slices/auth-slice';
import { useLocation, useNavigate } from 'react-router-dom';
import authImg from "../../assets/images/auth.png";
import AuthAction from '../components/AuthAction';
import { FaGoogle } from "react-icons/fa";
import { GoogleLogin } from "@react-oauth/google";

function Login() {
  const googleBtnRef = useRef()
  const location = useLocation();
  const auth = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const errorRef = useRef(null);
  const isInstructor = location.pathname.includes("instructor");
  const isAdmin = location.pathname.includes("admin");
  const from = location.state?.from || "/";
  const [userData , setUserData] = useState({
    email : "",
    password : ""
  });
  const [errors , setErrors] = useState({});

useEffect(() => {

  if(auth.error){
    errorRef.current.textContent = "invalid email or password";
  } else {
    if(isInstructor && auth.data?.token){
      navigate("/instructor")
    }else if(isAdmin && auth.data?.token){
      navigate("/admin")
     }
    else{
      if(auth.data?.twoFactorRequired){
        navigate("/verify2fa");
    } else if(auth.data?.token){
        navigate(from, { replace: true });
    }
    }
  }
}, [auth, navigate]);

  
  const handleGoogleLogin = async (credential) => {
    dispatch(googleAuth({credential}));
  }
  const handleChange = e => {
    const { name, value } = e.target;
    setUserData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: "" }));
  }

  const submitData = _ => {
    const newErrors = {};
    if (!userData.email.trim()) newErrors.email = "required";
    if (!userData.password.trim()) newErrors.password = "required";
    if(Object.keys(newErrors).length){
      return setErrors(newErrors);
    }
    dispatch(login({ userData }));
  }

  return (
    <div>
      <div className={loginStyles.bg}>
        <Image fluid src={authImg} alt="" />
        <Image fluid src={authImg} alt="" />
      </div>

      <div className={loginStyles.login}>
        <Container>
          <AuthHeading heading="Welcome Back to " text="LearnUp Online Study Center" />
          <form className='mt-4'>
            <input 
              type="email" 
              value={userData.email} 
              name='email'  
              placeholder={errors.email || "Email"} 
              className={errors.email && loginStyles.error} 
              onChange={handleChange}
            />
            <input 
              type="password" 
              value={userData.password} 
              name='password'  
              placeholder={errors.password || "Password"} 
              className={errors.password && loginStyles.error} 
              onChange={handleChange}
            />
            <span ref={errorRef} className='text-danger text-capitalize visibility-hidden'></span>
            <AuthAction action={submitData} text={"login"} />
          </form>
          {
            !location.pathname.includes("admin") && !location.pathname.includes("instructor") ? (<div className= {loginStyles.google}>
            <div className='text-center'>
              <span className={loginStyles.or}>or</span>
              <button
                type="button"
                onClick={() => googleBtnRef.current.querySelector("span").click()}
                className="border-0 "
                >
                <span className='me-2'>Login with</span>
                <FaGoogle />
              </button>
            </div>
            <div style={{ display: "none" }} ref={googleBtnRef}>
              <GoogleLogin
                onSuccess={(res) => handleGoogleLogin(res.credential)}
                onError={() => {
                  errorRef.current.textContent = "Google login failed";
                }}
              />
            </div>
          </div>) : ""
          }
          
        </Container>
      </div>
    </div>
  )
}

export default Login;
