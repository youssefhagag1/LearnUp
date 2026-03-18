import React from 'react'
import styles from "../styles/CoursesSkeleton.module.css"
import TableSkelton from '../../../shared/components/TableSkelton'
function CoursesSkeleton() {
  return (
    <div>
      <TableSkelton theadRows={7} tbodyRows={9}/>
    </div>
  )
}

export default CoursesSkeleton
