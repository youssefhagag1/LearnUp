import React, { useEffect } from 'react'
import styles from '../styles/SubscriptionsTable.module.css'
import { allSubscribtions } from '../../../rtk/slices/subscribe-slice';
import { useDispatch, useSelector } from 'react-redux';
import { Placeholder } from 'react-bootstrap';
function SubscriptionsTable() {
    const {subscribtions, loading} = useSelector(state => state.subscribe);
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(allSubscribtions());
    } , [dispatch])
  if(loading || !subscribtions) {
    return (
      <div className={styles.subscribtions}>
        <table className='table'>
          <tbody>
            <tr>
              <td>#</td>
              <td>Email</td>
              <td>Creation Date</td>
            </tr>
            {Array.from({ length: 6 }).map((_, index) => (
              <tr key={index}>
                <td><Placeholder animation="glow"><Placeholder xs={6} /></Placeholder></td>
                <td><Placeholder animation="glow"><Placeholder xs={10} /></Placeholder></td>
                <td><Placeholder animation="glow"><Placeholder xs={8} /></Placeholder></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }
  return (
    <div className={styles.subscribtions}>
      <table className='table'>
                      <tbody>
                      <tr >
                      <td>#</td>
                      <td>Email</td>
                      <td>Creation Date</td>
                    </tr>
                    {
                      subscribtions.length === 0 && (
                        <tr>
                          <td colSpan={3} className='text-center text-muted py-4'>No subscriptions found.</td>
                        </tr>
                      )
                    }
                      {
                      subscribtions?.map((subscribtion , index) => (
                        <tr key={subscribtion.id}>
                          <td>{index + 1}</td>
                          <td>{subscribtion.email}</td>
                          <td>{new Date(subscribtion.createdAt).toLocaleDateString()}</td>
                        </tr>
                      ))
                    }
                      </tbody>
        </table>
    </div>
  )
}

export default SubscriptionsTable
