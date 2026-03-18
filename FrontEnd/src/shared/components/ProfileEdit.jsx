import React, { useEffect, useRef, useState } from 'react'
import styles from "../../assets/styles/ProfileEdit.module.css"
import { useDispatch, useSelector } from 'react-redux'
import { Image } from 'react-bootstrap'
import MainBtn from './MainBtn'
import { deleteAvatar, updateProfile } from '../../rtk/slices/profile-slice'

function ProfileEdit() {
  const { user, loading } = useSelector(state => state.profile)
  const dispatch = useDispatch()

  const [updatedData, setUpdatedData] = useState({})
  const avatarRef = useRef()

  useEffect(() => {
    if (user) {
      setUpdatedData({
        first_name: user.first_name || "",
        last_name: user.last_name || "",
        phone: user.phone === "01000000000" ? "" : user.phone || "",
        twitter: user.twitter || "",
        facebook: user.facebook || "",
        linkedin: user.linkedin || "",
        bio: user.bio || ""
      })
    }
    console.log(user)
  }, [user])

  const handleChange = e => {
    const { name, value } = e.target
    setUpdatedData(prev => ({ ...prev, [name]: value }))
  }


  const handleUpdateAvatar = e => {
    const formData = new FormData()
    formData.append("avatar", e.target.files[0])
    dispatch(updateProfile({ id: user.id, data: formData }))
  }

  if (!user) return null

  return (
    <div className={styles.profileEdit}>
      <span className={`text-capitalize px-4 py-3 ${styles.profiledetails}`}>
        profile details
      </span>

      <div className={styles.info}>
        <div className='d-flex flex-wrap gap-4 justify-content-between align-items-center py-4 mb-4 mx-3'>
          <div className='d-flex align-items-center gap-3'>
            <Image src={user.avatar} fluid className={styles.avatar} />
            <div>
              <h4 className='mb-0'>Your avatar</h4>
              <span className={styles.hint}>
                PNG or JPG no bigger than 500px wide and tall.
              </span>
            </div>
          </div>

          <div className={styles.btns}>
            <button type="button" onClick={() => avatarRef.current.click()}>
              update
            </button>
            <input
              type="file"
              className='d-none'
              ref={avatarRef}
              onChange={handleUpdateAvatar}
            />
            <button
              type="button"
              onClick={() => dispatch(deleteAvatar({ id: user.id }))}
            >
              delete
            </button>
          </div>
        </div>

        <div className='mx-3 mb-4'>
          <div>
            <h4>Personal Details</h4>
            <span className={styles.hint}>
              Edit your personal information and social media.
            </span>
          </div>

          <form className='mt-4'>
            <div>
              <div>
                <label>first name</label>
                <input
                  type="text"
                  name="first_name"
                  placeholder='first name'
                  value={updatedData.first_name}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label>last name</label>
                <input
                  type="text"
                  name="last_name"
                  placeholder='last name'
                  value={updatedData.last_name}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div>
              <div>
                <label>phone</label>
                <input
                  type="text"
                  name="phone"
                  placeholder='phone'
                  value={updatedData.phone}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label>twitter</label>
                <input
                  type="url"
                  name="twitter"
                  placeholder='URL'
                  value={updatedData.twitter}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div>
              <div>
                <label>facebook</label>
                <input
                  type="url"
                  name="facebook"
                  placeholder='URL'
                  value={updatedData.facebook}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label>linkedin</label>
                <input
                  type="url"
                  name="linkedin"
                  placeholder='URL'
                  value={updatedData.linkedin}
                  onChange={handleChange}
                />
              </div>
            </div>

            <label>Bio</label>
            <textarea
              rows={6}
              name="bio"
              placeholder='Bio'
              value={updatedData.bio}
              onChange={handleChange}
            />

            <div className='mt-3' onClick={() => dispatch(updateProfile({ id: user.id, data: updatedData }))}>
              <MainBtn text={loading ? "updating..." : "update profile"} />
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default ProfileEdit
