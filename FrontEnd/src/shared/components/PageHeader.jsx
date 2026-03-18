import React from 'react'
import styles from "../../assets/styles/PageHeader.module.css"
function PageHeader({title , text}) {
  return (
     <header className={styles.header}>
             <h2>{title}</h2>
            {text && <p className='p-0 m-0'>
                        {text}
                    </p>}
    </header>
  )
}

export default PageHeader
