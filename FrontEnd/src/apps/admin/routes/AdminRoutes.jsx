import React from 'react'
import Login from '../../../shared/pages/Login'
import { Route, Routes } from 'react-router-dom'
import Admin from '../pages/Admin'
import ProfileEdit from './../../../shared/components/ProfileEdit';
import Dashboard from '../components/Dashboard';
import Students from '../components/Students';
import StudentAdmin from "../components/StudentAdmin";
import Instructors from '../components/Instructors';
import Instructor from '../../../shared/pages/Instructor';
import Earnings from '../components/Earnings';
import SubscriptionsTable from '../components/SubscriptionsTable';
import Subscriptions from '../components/Subscriptions';
import SubscriptionsForm from '../components/SubscriptionsForm';
import HelpAndSupport from '../components/HelpAndSupport';
function AdminRoutes() {
  return (
    <Routes>
        <Route path='/' element={<Admin/>}>
          <Route index element={<Dashboard/>}/>
          <Route path='profile' element={<ProfileEdit/>}/>
          <Route path='dashboard' element={<Dashboard/>}/>
          <Route path='students' element={<Students/>}/>
          <Route path='students/:id' element={<StudentAdmin/>}/>
          <Route path='instructors' element={<Instructors/>}/>
          <Route path='instructors/:id' element={<Instructor/>}/>
          <Route path='earnings' element={<Earnings/>}/>
          <Route path='earnings/:id' element={<Instructor/>}/>
          <Route path='subscriptions' element={<Subscriptions/>}>
            <Route index element={<SubscriptionsTable/>}/>
            <Route path='publish' element={<SubscriptionsForm/>}/>
          </Route>
          <Route path='help-and-support' element={<HelpAndSupport/>}/>
        </Route>
        <Route path='login' element={<Login/>}/>
    </Routes>
  )
}

export default AdminRoutes
