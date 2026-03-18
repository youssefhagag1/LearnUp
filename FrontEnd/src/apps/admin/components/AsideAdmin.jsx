import React from 'react'
import Aside from '../../../shared/components/Aside'
import { FaUserGroup } from 'react-icons/fa6'
import { FaUserFriends } from 'react-icons/fa'
import { MdAttachMoney } from 'react-icons/md'
import { SlSocialDropbox } from 'react-icons/sl'

function AsideAdmin() {
  return (
      <Aside links={[
        { name: "Students", path: "students", icon: <FaUserGroup /> } ,
        { name: "Instructors", path: "instructors", icon: <FaUserFriends /> } , 
        { name: "Earnings", path: "earnings", icon: <MdAttachMoney /> } ,
        { name: "Subscriptions", path: "subscriptions", icon: <SlSocialDropbox /> } ,
        { name: "Help & Support", path: "help-and-support", icon: <FaUserFriends /> } ,
      
      ]}/>

  )
}

export default AsideAdmin
