import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { confirm } from "../../../rtk/slices/payment-slice";
import styles from "../styles/success.module.css";
import Spinner from "../../../shared/components/Spinner";
import { Container } from 'react-bootstrap'
import MainBtn from "../../../shared/components/MainBtn"
import { IoMdCheckmarkCircle } from "react-icons/io";

function Success() {
  const [searchParams] = useSearchParams();
  const dispatch = useDispatch();
  const { data, loading , error } = useSelector(state => state.payment);
 const [called, setCalled] = useState(false);

useEffect(() => {
  if (!called) {
    const sessionId = searchParams.get("session_id");
    dispatch(confirm({ sessionId }));
    setCalled(true);
  }
}, [called, searchParams, dispatch]);



 if(!data || loading) return <div className="spinner"><Spinner/></div>
  return (
    <div className={styles.success}>
        <Container>
            <div className="d-flex flex-column  align-items-center justify-content-center  p-5 rounded-2">
                <IoMdCheckmarkCircle size={40} />
                <p className="text-capitalize mt-4 mb-1">{data.message}</p>
                <MainBtn text={"Go to courses"} path={"/profile"}/>
            </div>
        </Container>
        
    </div>
  );
}

export default Success;
