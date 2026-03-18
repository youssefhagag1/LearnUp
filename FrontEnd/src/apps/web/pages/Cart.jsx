import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import styles from "../styles/cart.module.css"
import { clearCart, getCart, removeCourse } from '../../../rtk/slices/cart-slice';
import { enroll } from '../../../rtk/slices/payment-slice';
import PageTitle from '../components/PageTitle';
import { Col, Container , Row} from 'react-bootstrap';
import MainBtn from '../../../shared/components/MainBtn';
import SecondaryBtn from '../../../shared/components/SecondaryBtn';
import { MdHourglassEmpty } from "react-icons/md";
import TableSkelton from '../../../shared/components/TableSkelton';


function Cart() {
    const { cart , loading } = useSelector(state => state.cart);
    const { url, error: paymentError } = useSelector(state => state.payment);
    const [billing , setBilling] = useState({
        total : 0,
        basic : 0,
        discount : 0
    })
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(getCart())
    } , [])

    useEffect(() => {
        if(cart){
            let total = 0;
            let basic = 0;
            let discount = 0;
            cart.courses.forEach(course => {
                total += Number(course.price);
                basic += Number(course.price);
                discount += Number.parseInt(course.price * (course.off / 100));
            })
            setBilling({total , basic , discount})
        }
    } ,[cart])

    useEffect(() => {
        if(url){
            window.location.href = url; 
        } else if(paymentError){
            console.log(paymentError)
        }
    }, [url, paymentError])

    const handelRemoveCourse = (courseId) => {
        dispatch(removeCourse({courseId}))
    }

    const handleCheckout = () => {
        if(cart.courses.length > 0){
            const courseIds = cart.courses.map(c => c.id); 
            dispatch(enroll({ courseIds }));
        }
    }

    if(!cart) return <Container className={`${styles.loading} py-5`}><TableSkelton theadRows={4} tbodyRows={8}/></Container>
    if(cart.courses.length === 0) return (
        <div className={styles.emptyCart}>
            <Container>
                <div className={styles.emptyCartCard}>
                    <div className={styles.emptyIconWrap}>
                        <MdHourglassEmpty />
                    </div>
                    <h2>Cart is Empty</h2>
                    <p>
                        You have not added any courses yet. Start exploring courses and build your learning path.
                    </p>
                    <div className={styles.emptyActions}>
                        <MainBtn text={"browse courses"} path={"/courses"} width={100} />
                        <SecondaryBtn text={"back home"} path={"/"} full={true} />
                    </div>
                </div>
            </Container>
        </div>
    )

    return (
        <div className={styles.cart}>
            <PageTitle title={"cart"}/>
           <div className='py-5'>
             <Container>
                <Row className='gy-5'>
                    <Col lg={8}>
                        <table className={`${styles.cartTable} table`}>
                            <thead>
                                <tr>
                                    <td>#</td>
                                    <td>title</td>
                                    <td>price</td>
                                    <td>action</td>
                                </tr>
                            </thead>
                            <tbody>
                                {cart.courses.map(course => (
                                    <tr key={course.id}>
                                        <td><img src={course.introduction.poster} alt="" /></td>
                                        <td>{course.title}</td>
                                        <td>${course.price}</td>
                                        <td><button onClick={() => handelRemoveCourse(course.id)}>Remove</button></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <div className={styles.empty}>
                            <button onClick={() => dispatch(clearCart())}>Empty Cart</button>
                        </div>
                    </Col>
                    <Col lg={4}>
                        <div className={styles.billing}>
                           <h4>Billing Summary</h4> 
                           <div>
                                <div>
                                    <span>Base Price</span>
                                    <span>${billing.basic.toFixed(2)}</span>
                                </div>
                                <div>
                                    <span>Discount</span>
                                    <span>${billing.discount.toFixed(2)}</span>
                                </div>
                           </div>
                           <div className={styles.total}>
                                <span className='fs-5'>Total Cost</span>
                                <span>${billing.total.toFixed(2)}</span>
                           </div>
                           <div onClick={handleCheckout}>
                            <MainBtn text={"proceed to checkout"} width={100} />
                           </div>
                        </div>   
                    </Col>
                </Row>
            </Container>
           </div>
        </div>
    )
}

export default Cart
