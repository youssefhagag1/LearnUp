import React, { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import WebLayout from '../layouts/WebLayout'
import Home from '../pages/Home'
import Courses from '../pages/Courses'
import CourseDetails from '../pages/CourseDetails'
import CourseOverview from '../../../shared/components/CourseOverview'
import Circullum from '../../../shared/components/Circullum'
import InstructorInfo from '../components/InstructorInfo'
import CourseReviews from '../../../shared/components/CourseReviews'
import Login from '../../../shared/pages/Login'
import Register from '../../../shared/pages/Register'
import Profile from '../../../shared/pages/Profile'
import Cart from '../pages/cart'
import Success from '../pages/Success'
import Blog from '../../../shared/pages/Blog'
import BlogDetails from '../../../shared/pages/BlogDetails'
import MyBlogs from '../../../shared/components/MyBlogs'
import ProfileEdit from '../../../shared/components/ProfileEdit'
import EnrolledCourses from '../../../shared/components/EnrolledCourses'
import Contact from '../../../shared/pages/Contact'
import { socket } from '../../../shared/socket'
import HelpAndSupport from '../components/HelpAndSupport'
import Enable2fa from '../../../shared/components/Enable2fa'
import Verify2fa from '../../../shared/pages/Verify2fa'
import Instructor from '../../../shared/pages/Instructor'

function WebRoutes() {
  return (
    <WebLayout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path="/profile" element={<Profile />}>

          <Route index element={<EnrolledCourses />} />
          <Route path="edit" element={<ProfileEdit />} />
          <Route path="courses" element={<EnrolledCourses />} />
          <Route path="blogs" element={<MyBlogs />}/>
          <Route path="help" element={<HelpAndSupport/>}/>
          <Route path="enable2fa" element={<Enable2fa/>}/>

        </Route>

        <Route path='/verify2fa' element={<Verify2fa/>}/>
        <Route path='/blogs' element={<Blog/>}/>
        <Route path='/blogs/:id' element={<BlogDetails/>}/>
        <Route path="/instructors/:id" element={<Instructor />}/>
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:id" element={<CourseDetails />}>
        <Route index element={<CourseOverview/>}/>
        <Route path='overview' element={<CourseOverview/>}/>
        <Route path='circullum' element={<Circullum/>}/>
        <Route path='instructor' element={<InstructorInfo/>}/>
        <Route path='reviews' element={<CourseReviews/>}/>
        </Route>
        <Route path='/success' element={<Success/>}/>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/contact' element={<Contact/>}/>
      </Routes>
    </WebLayout>
  )
}

export default WebRoutes
