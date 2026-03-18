import React from 'react'
import styles from "../../assets/styles/BlogUser.module.css"
import { Image } from 'react-bootstrap'
import {
  FaLinkedin,
  FaFacebook,
  FaTwitter,
} from "react-icons/fa";

function BlogUser({user}) {
  return (
    <div className={styles.user}>
        <div className={styles.img}>
            <Image src={user.avatar}/>
        </div>
        <h3>{user.first_name} {user.last_name}</h3>

        <div className={styles.socialIcons}>
            <a
                href={user.linkedin}
            >
                <FaLinkedin />
            </a>

            <a
                href={user.facebook}
            >
                <FaFacebook />
            </a>

            <a
                href={user.twitter}
            >
                <FaTwitter />
            </a>
        </div>
        <p className='text-capitalize'>{user.bio}</p>

    </div>
  )
}

export default BlogUser
