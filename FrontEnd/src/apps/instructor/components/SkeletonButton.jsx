import React from 'react'
import styles from "../styles/SkeletonButton.module.css"
function SkeletonButton({light}) {
  return (
      <button className={`${styles.skeletonBtn} ${light && styles.light}`}></button>
  )
}

export default SkeletonButton
