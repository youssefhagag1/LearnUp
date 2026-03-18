import React from 'react'
import styles from "../../assets/styles/ContactInfo.module.css"
function ContactInfo({icon , title , desc , email}) {
  return (
    <div className={`${styles.contactInfo} d-flex gap-3`}>
      <span>{icon}</span>
      <div>
        <h6>{title}</h6>
        {email ? <a className='text-decoration-none' href={`mailto::${email}`}>{email}</a> : <p className='mb-0'>{desc}</p>}
      </div>
    </div>
  )
}

export default ContactInfo
