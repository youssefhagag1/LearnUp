import React, { useEffect, useState } from 'react'
import { Link , useSearchParams } from 'react-router-dom';
import styles from "../styles/Users.module.css"
import { useDispatch, useSelector } from 'react-redux';
import { getUsers , deleteUser , reset } from '../../../rtk/slices/admin-slice';
import { FaCaretLeft, FaCaretRight } from 'react-icons/fa';
import { MdDeleteOutline } from 'react-icons/md';
import Swal from 'sweetalert2'
import { Placeholder } from 'react-bootstrap';
function Users({role}) {
    const [page , setPage] = useState(1);
    const [limit , setLimit] = useState(9);
    const [search , setSearch] = useState("");
    const [params , setParms] = useSearchParams();
    const {usersData , loading} = useSelector(state => state.admin);
    const dispatch = useDispatch();
    useEffect(() => {
      dispatch(getUsers({ page, limit, search , role}))
    }, [dispatch, page, limit, search , role])
      useEffect(() => {
        setParms({page , limit , search , role})
      }, [page , limit , search, role, setParms])
    
      useEffect(() => {
        setPage(1)
      }, [search])

      useEffect(() => {
        return () => {
          dispatch(reset())
        }
      }, [dispatch])
      const handleDeleteUser = async (id) => {
     await Swal.fire({
       title: "Are you sure?",
       text: "You won't be able to revert this!",
       icon: "warning",
       showCancelButton: true,
       cancelButtonColor: "#d33",
       confirmButtonText: "Yes, delete it!",
       showLoaderOnConfirm: true,   
       allowOutsideClick: () => !Swal.isLoading(),
    
       preConfirm: async () => {
         try {
           const status = await dispatch(deleteUser(id)).unwrap();
    
           if (status === "success") {
             await dispatch(getUsers({ page, limit, search , role })).unwrap();
             Swal.fire({
               title: "Deleted!",
               text: "Your User has been deleted.",
               icon: "success"
             });
           }
         } catch (err) {
           Swal.showValidationMessage(
             err?.message || "Something went wrong"
           );
         }
       }
     });
    
    };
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
    const isUsersDataReady = Array.isArray(usersData?.users);
    if(loading || !isUsersDataReady) {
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
          <div className={styles.users}>
            <table className='table'>
              <tbody>
                <tr>
                  <td>#</td>
                  <td>Avatar</td>
                  <td>Student</td>
                  <td>Email</td>
                  <td>Phone</td>
                  <td>Creation Date</td>
                  <td className='bg-danger text-white'>Delete</td>
                </tr>
                {Array.from({ length: 6 }).map((_, index) => (
                  <tr key={index}>
                    <td><Placeholder animation="glow"><Placeholder xs={6} /></Placeholder></td>
                    <td><Placeholder animation="glow"><Placeholder xs={8} /></Placeholder></td>
                    <td><Placeholder animation="glow"><Placeholder xs={10} /></Placeholder></td>
                    <td><Placeholder animation="glow"><Placeholder xs={10} /></Placeholder></td>
                    <td><Placeholder animation="glow"><Placeholder xs={8} /></Placeholder></td>
                    <td><Placeholder animation="glow"><Placeholder xs={8} /></Placeholder></td>
                    <td><Placeholder animation="glow"><Placeholder xs={6} /></Placeholder></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )
    }
    const users = usersData?.users || [];
    const totalUsers = usersData?.totalUsers || 0;
    const totalPages = usersData?.totalPages || 0;
  return (
    <div>
      <div className="my-3">
      <div className='d-flex align-items-center flex-wrap justify-content-between px-4 mb-3'>
        <h2 className='text-capitalize'>Total {role} {totalUsers}</h2>
        <input
          type="text"
          placeholder='Search...'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={styles.searchInput}
        />
      </div>
      <div className={styles.users}>
        <table className='table'>
                    <tbody>
                      <tr >
                      <td>#</td>
                      <td>Avatar</td>
                      <td>Student</td>
                      <td>Email</td>
                      <td>Phone</td>
                      <td>Creation Date</td>
                      <td className='bg-danger text-white'>Delete</td>
                    </tr>
                    {
                      users.length === 0 && (
                        <tr>
                          <td colSpan={7} className='text-center text-muted py-4'>No users found.</td>
                        </tr>
                      )
                    }
                      {
                      users.map((user , index) => (
                        <tr key={user.id}>
                          <td>{index + 1}</td>
                          <td>
                            <Link to={`${user.id}`}><img className='img-fluid' src={user.avatar} alt="" /></Link>
                          </td>
                          <td>
                            <Link  to={`${user.id}`} className='text-decoration-none'>{user.full_name}</Link>
                          </td>
                          <td>{user.email}</td>
                          <td>{user.phone}</td>
                          <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                          <td >
                            <button className='border-0' onClick={() => handleDeleteUser(user.id)}><MdDeleteOutline className='text-danger'/></button>
                          </td>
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

export default Users
