import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Instructor from '../pages/Instructor'
import Register from '../../../shared/pages/Register'
import Login from '../../../shared/pages/Login'
import Dashboard from '../components/Dashboard'
import Courses from '../components/Courses'
import Students from '../components/Students'
import AllCourses from '../components/AllCourses'
import PublishedCourses from '../components/PublishedCourses'
import DraftCourses from '../components/DraftCourses'
import AddNewCourse from '../components/AddNewCourse'
import AddNewChapter from '../components/AddNewChapter'
import EditCourse from '../components/EditCourse'
import UpdateCourse from '../components/UpdateCourse'
import Chapters from '../components/Chapters'
import CourseInfo from '../components/CourseInfo'
import CourseOverview from './../../../shared/components/CourseOverview';
import Circullum from './../../../shared/components/Circullum';
import CourseReviews from './../../../shared/components/CourseReviews';
import Intro from '../../../shared/components/Intro'
import Chapter from '../components/chapter'
import AddNewLecture from '../components/AddNewLecture'
import LecturesTable from '../components/LecturesTable'
import StudentIns from '../components/StudentIns'
import Earnings from '../components/Earnings'
import ProfileEdit from '../../../shared/components/ProfileEdit'
import MyBlogs from '../../../shared/components/MyBlogs'
import BlogDetails from './../../../shared/pages/BlogDetails';


function InstructorRoutes() {
  return (
    <Routes>
        <Route path='/' element={<Instructor/>}>
          <Route index element={<Dashboard/>}/>
          <Route path='dashboard' element={<Dashboard/>}/>
          <Route path='profile' element={<ProfileEdit/>}/>
          <Route path='courses' element={<Courses/>}>
            <Route index element={<AllCourses/>}/>
            <Route path='all' element={<AllCourses/>}/>
            <Route path='published' element={<PublishedCourses/>}/>
            <Route path='draft' element={<DraftCourses/>}/>
          </Route>
          <Route path='courses/add' element={<AddNewCourse/>}/>
          <Route path='courses/:id' element={<CourseInfo/>}>
            <Route index element={<CourseOverview/>}/>
            <Route path='overview' element={<CourseOverview/>}/>
            <Route path='circullum' element={<Circullum/>}/>
            <Route path='reviews' element={<CourseReviews/>}/>
            <Route path='intro' element={<Intro/>}/>
          </Route>
          <Route path='courses/:id/edit' element={<EditCourse/>}>
            <Route index element={<UpdateCourse/>}/>
            <Route path='update' element={<UpdateCourse/>}/>
            <Route path='chapters' element={<Chapters/>}>
              <Route index element={<AddNewChapter/>}/>
              <Route path='add' element={<AddNewChapter/>}/>
              <Route path=':chapterId' element={<Chapter/>}>
                <Route index element={<LecturesTable/>}/>
                <Route path='lectures' element={<LecturesTable/>}/>
                <Route path='add-lecture' element={<AddNewLecture/>}/>
              </Route>
            </Route>
          </Route>
          <Route path='students' element={<Students/>}/>
          <Route path='students/:id' element={<StudentIns/>}/>
          <Route path='earnings' element={<Earnings/>}/>
          <Route path='blogs' element={<MyBlogs/>}/>
          <Route path='blogs/:id' element={<BlogDetails/>}/>
        </Route>
        <Route path='register' element={<Register/>}/>
        <Route path='login' element={<Login/>}/>
    </Routes>
  )
}

export default InstructorRoutes
