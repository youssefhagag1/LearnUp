import React from 'react'
import PageTitleStyles from '../styles/PageTitle.module.css'
import { Container } from 'react-bootstrap'
import { useLocation } from 'react-router-dom'
import locationPath from '../../../shared/utils/locationPath';
function PageTitle({title}) {
const location = useLocation();  
  return (
    <div className={PageTitleStyles.pageTitle}>
      <Container>
        <div className='text-white d-flex gap-2 text-capitalize'>{locationPath(location.pathname)}</div>
        <h2 className='text-white mt-4 fw-bold text-capitalize'>{title}</h2>
      </Container>
    </div>
  )
}

export default PageTitle
