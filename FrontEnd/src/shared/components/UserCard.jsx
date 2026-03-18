import React from 'react'
import styles from "../../assets/styles/UserCard.module.css"
import SecondaryBtn from './SecondaryBtn';
function UserCard({ user , path }) {
  return (
    <div className={`${styles.userCard} position-relative d-flex flex-column gap-3 p-4 align-items-center text-center  border rounded`}>
      <img src={user.avatar} alt={user.first_name} />
      <h5 className='mb-0'>{user.first_name} {user.last_name}</h5>
       <SecondaryBtn full={true} rounded={true} text="view profile" path={`${path}/${user.id}`} />
    </div>

  )
}

export default UserCard