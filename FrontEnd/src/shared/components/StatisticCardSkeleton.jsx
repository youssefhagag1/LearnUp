import React from 'react'
import { Placeholder } from 'react-bootstrap'
import styles from "../../assets/styles/StatisticCardSkeleton.module.css"
function StatisticCardSkeleton() {
  return (
    <div className={`${styles.card} px-3 py-4 rounded-2 d-flex flex-column justify-content-between`}>
      <Placeholder xs={6} bg="secondary"/>
      <div className='d-flex gap-4 justify-content-between'>
        <Placeholder xs={5} bg="secondary"/>
        <Placeholder xs={5} bg="secondary"/>
      </div>
    </div>
  )
}

export default StatisticCardSkeleton
