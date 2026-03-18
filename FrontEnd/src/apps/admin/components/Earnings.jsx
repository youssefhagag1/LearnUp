import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { getEarnings } from '../../../rtk/slices/admin-slice';
import { useEffect } from 'react';
import styles from "../styles/Earnings.module.css";
import { Link, useSearchParams } from 'react-router-dom';
import { FaCaretLeft, FaCaretRight } from 'react-icons/fa';
import { Placeholder } from 'react-bootstrap';
function Earnings() {
    
  const {earningsData, loading} = useSelector(state => state.admin);
    const dispatch = useDispatch();
    const [page , setPage] = useState(1);
    const [limit , setLimit] = useState(9);
    const [search , setSearch] = useState("");
    const [params , setParms] = useSearchParams();
    useEffect(() => {
          dispatch(getEarnings({ page, limit, search}))
        }, [dispatch, page, limit, search])
          useEffect(() => {
            setParms({page , limit , search})
          }, [page , limit , search, setParms])
        
          useEffect(() => {
            setPage(1)
          }, [search])
     const pagenation = () => {
            const options = [];
            if(page > 1){
              options.push(<button key="prev" onClick={() => setPage(page - 1)}><FaCaretLeft /></button>)
            }
            for(let i = 1 ; i <= totalPages ; i++){
              options.push(<button key={i} onClick={() => setPage(i)} className={page === i ? `${styles.active}` : ""}>{i}</button>)
            }
            if(page < totalPages){
              options.push(<button key="next" onClick={() => setPage(page + 1)}><FaCaretRight /></button>)
            }
            return options;
        }
    const isEarningsReady = Array.isArray(earningsData?.earnings);
    if(loading || !isEarningsReady) {
      return (
        <div className="my-3 px-4">
          <div className='d-flex align-items-center flex-wrap justify-content-between mb-3'>
            <Placeholder as="h6" animation="glow" className='mb-0 col-4'>
              <Placeholder xs={12} />
            </Placeholder>
            <Placeholder animation="glow" className='col-3'>
              <Placeholder xs={12} style={{ height: "16px" }} />
            </Placeholder>
          </div>
          <div className={styles.earnings}>
            <table className='table'>
              <tbody>
                <tr>
                  <td>#</td>
                  <td>Avatar</td>
                  <td>Instructor</td>
                  <td>Email</td>
                  <td>Amount</td>
                  <td>Creation Date</td>
                </tr>
                {Array.from({ length: 6 }).map((_, index) => (
                  <tr key={index}>
                    <td><Placeholder animation="glow"><Placeholder xs={6} /></Placeholder></td>
                    <td><Placeholder animation="glow"><Placeholder xs={8} /></Placeholder></td>
                    <td><Placeholder animation="glow"><Placeholder xs={10} /></Placeholder></td>
                    <td><Placeholder animation="glow"><Placeholder xs={10} /></Placeholder></td>
                    <td><Placeholder animation="glow"><Placeholder xs={8} /></Placeholder></td>
                    <td><Placeholder animation="glow"><Placeholder xs={8} /></Placeholder></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )
    }
    const earnings = earningsData?.earnings || [];
    const totalUsers = earningsData?.totalEarnings || 0;
    const totalPages = earningsData?.totalPages || 0;
  return (
    <div>
      <div className="my-3">
      <div className='d-flex align-items-center flex-wrap justify-content-between px-4 mb-3'>
        <h2 className='text-capitalize'>Total Earnings ${totalUsers.toFixed(2)}</h2>
        <input
          type="text"
          placeholder='Search...'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={styles.searchInput}
        />
      </div>
      <div className={styles.earnings}>
        <table className='table'>
                    <tbody>
                      <tr >
                      <td>#</td>
                      <td>Avatar</td>
                      <td>Instructor</td>
                      <td>Email</td>
                      <td>Amount</td>
                      <td>Creation Date</td>
                    </tr>
                    {
                      earnings.length === 0 && (
                        <tr>
                          <td colSpan={6} className='text-center text-muted py-4'>No earnings data found.</td>
                        </tr>
                      )
                    }
                      {
                      earnings.map((e , index) => (
                        <tr key={e.instructor._id}>
                          <td>{index + 1}</td>
                          <td>
                            <Link to={`${e.instructor._id}`}><img className='img-fluid' src={e.instructor.avatar} alt="" /></Link>
                          </td>
                          <td>
                            <Link  to={`${e.instructor._id}`} className='text-decoration-none'>{e.instructor.full_name}</Link>
                          </td>
                          <td>{e.instructor.email}</td>
                             <td>${e.amount.toFixed(2)}</td>
                          <td>{new Date(e.instructor.createdAt).toLocaleDateString()}</td>
                        </tr>
                      ))
                    }
                    </tbody>
        </table>
      </div>
      {
          totalPages > 1 && <div className={`d-flex align-items-center gap-3 justify-content-center my-3 ${styles.pagenation}`}>
          {pagenation()}
        </div>      
      }
      
    </div>
    </div>
  )
}

export default Earnings
