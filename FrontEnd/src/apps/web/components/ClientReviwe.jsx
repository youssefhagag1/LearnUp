import React from 'react'
import ClientReviweStyles from "../styles/ClientReviwe.module.css"
import { Image } from 'react-bootstrap'
import Rate from '../../../shared/components/Rate'
import { FiClock } from "react-icons/fi";
import { Link } from 'react-router-dom';

function ClientReviwe({reviwe}) {
  return (
    <div className={ClientReviweStyles.reviwe}>
      <Image src={reviwe.user.avatar} fluid roundedCircle/>
      <div className={ClientReviweStyles.info}>
        <div className='d-flex flex-wrap gap-2  justify-content-between align-items-start'>
            <div>
                <Link>{reviwe.name}</Link>
                <div className='d-flex gap-2 align-items-center'>
                    <Rate rate={reviwe.rate}/>
                    <span className={ClientReviweStyles.rate}>{reviwe.rate}</span>
                </div>
            </div>
            <div className={ClientReviweStyles.date}>
                <FiClock />
                <span>{(new Date(reviwe.createdAt)).toDateString()}</span>
            </div>
        </div>
        <p className='mb-0 mt-4'>"{reviwe.comment}</p>
      </div>
    </div>
  )
}

export default ClientReviwe
