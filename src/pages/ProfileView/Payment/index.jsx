import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux'
import { createPaymentOrderAPI, getCEPByCEPPlanIDAPI, savePaymentAPI, verifyPaymentAPI } from '../../../services/slices/cepSlice';
import { Col, Modal, ModalBody, Row } from 'reactstrap';
import { useNavigate, useParams } from 'react-router-dom';
import moment from 'moment';
import { CloseIcon, Emoji, PARTICIPATION_MCN } from '../../../assets';
import * as Icon from "react-feather";
import { Loader } from '../../../components';
import { getUserPaymentAPI } from '../../../services/slices/profileSlice';


const Payment = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [cepData, setCEPData] = useState(null);
    const [currency, setCurrency] = useState(null);
    const [symbol, setSymbol] = useState(null);
    const { id, subId } = useParams();
    const [modal, setModal] = useState(false);
    const [noPaymentModal, setNoPaymentModal] = useState(false);
    const [razorPayPaymentID, setRazorPayPaymentID] = useState("TXN123456789");
    const [paymentDate, setPaymentDate] = useState(moment(new Date()).format("YYYY-MM-DD"));
    const { candidateProfileData } = useSelector(
        (state) => state.auth
    );

    useEffect(() => {
        if (localStorage.getItem('country_code') == 'IN') {
            setCurrency("INR"); setSymbol("₹");
        } else if (localStorage.getItem('country_code') == 'SG') {
            setCurrency("SGD"); setSymbol("S$");
        } else if (localStorage.getItem('country_code') == 'US') {
            setCurrency("USD"); setSymbol("$");
        } else if (localStorage.getItem('country_code') == 'AU') {
            setCurrency("AUD"); setSymbol("A$");
        } else if (localStorage.getItem('country_code') == 'UK') {
            setCurrency("GBP"); setSymbol("£");
        }
    }, [])

    const { loading, getCEPDetailByCEPPlanIDData } = useSelector((state) => state.cep)

    useEffect(() => {
        if (getCEPDetailByCEPPlanIDData) {
            setCEPData(getCEPDetailByCEPPlanIDData?.description)
        }
    }, [getCEPDetailByCEPPlanIDData])

    useEffect(() => {
        dispatch(getCEPByCEPPlanIDAPI({ id: id }));
    }, [id])

    const clickOnEnroll = ({ paymentInfo, amount }) => {
        console.log("--------------amountInfo-----", paymentInfo);

        if (localStorage.getItem('country_code').toUpperCase() === 'IN') {
            handlePayment(paymentInfo, amount);
        } else {
            setNoPaymentModal(true);
        }

    }

    const loadScript = (src) => {
        return new Promise((resolve) => {
            const script = document.createElement('script');
            script.src = src;
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };

    const handlePayment = async (paymentInfo, amount) => {
        const isScriptLoaded = await loadScript('https://checkout.razorpay.com/v1/checkout.js');
        if (!isScriptLoaded) {
            alert('Razorpay SDK failed to load. Please check your network.');
            return;
        }

        const payload = {
            "operation": "order_creation",
            "amount": amount * 100,
            "currency": currency,
            "receipt": "receipt#1",
        }
        dispatch(createPaymentOrderAPI(payload)).then((res) => {
            console.log("----res------", res);
            if (res?.status === 200) {
                let order_id = res?.data?.order_id

                const options = {
                    key: process.env.REACT_APP_RAZORPAY_API_KEY,
                    amount: amount * 100,
                    currency: currency,
                    name: "myCareerNext",
                    description: 'Generative AI Course',
                    image: 'https://s3mcnfiles.s3.ap-south-1.amazonaws.com/logo/Modern+Brand+Name+Initials+Typography+Logo.svg',
                    handler: async (response) => {

                        dispatch(verifyPaymentAPI({
                            "operation": "order_verification",
                            "razorpay_order_id": order_id,
                            "razorpay_payment_id": response?.razorpay_payment_id,
                            "razorpay_signature": response?.razorpay_signature
                        })).then((resMain) => {
                            if (resMain.status === 200) {
                                setRazorPayPaymentID(response?.razorpay_payment_id);
                                setPaymentDate(moment(new Date()).format("YYYY-MM-DD"));
                                try {
                                    dispatch(savePaymentAPI({
                                        "email": candidateProfileData?.email,
                                        "first_name": candidateProfileData?.first_name,
                                        "last_name": candidateProfileData?.last_name,
                                        "phone": candidateProfileData?.mobile,
                                        "amount": amount,
                                        "payment_id": response?.razorpay_payment_id,
                                        "cep_plan_id": getCEPDetailByCEPPlanIDData?.id,
                                        "tenant_id": getCEPDetailByCEPPlanIDData?.tenant_id,
                                        "plan_type": getCEPDetailByCEPPlanIDData?.plan_name || getCEPDetailByCEPPlanIDData?.plan_type,
                                        "payment_type": paymentInfo,
                                        "plan_id": id,
                                    })).then((res) => {
                                        setModal(true);
                                    })
                                } catch (err) {
                                    alert('Error verifying payment: ' + err.message);
                                }

                            }
                        })

                    },
                    prefill: {
                        name: candidateProfileData?.first_name + " " + candidateProfileData?.last_name,
                        email: candidateProfileData?.email,
                        contact: candidateProfileData?.mobile,
                    },
                    notes: {
                        address: 'Razorpay Corporate Office',
                    },
                    theme: {
                        color: '#3399cc',
                    },
                };

                const paymentObject = new window.Razorpay(options);
                paymentObject.open();
            }
        })


    };

    const afterPaymentModal = (
        <Modal
            isOpen={modal}
            backdrop={true}
            className="modal-dialog-centered modal-md thank-you-modal"
            style={{ maxWidth: "500px" }}
        >
            <div className="d-flex justify-content-end">
                <img
                    className="cursor-pointer"
                    src={CloseIcon}
                    height={24}
                    width={24}
                    alt=""
                    onClick={() => dispatch(getUserPaymentAPI()).then((res) => navigate('/profileview/personalInfo'))}
                />
            </div>
            {/* <ModalHeader>
                    </ModalHeader> */}
            <ModalBody className="pb-3 px-sm-3 thank-you-modal give-feedback">
                <div className='d-flex justify-content-center'>
                    <p style={{ fontSize: "20px", fontWeight: "bold", color: "#7ed321" }}>
                        Thank you for subscribing to our platform
                    </p>
                </div>
                <div className="text-center modal-description mb-2">
                    <span>{`Your payment has been processed successfully. We're excited to have you join our learning community!`}</span>
                </div>
                <div style={{ backgroundColor: "#e3f2fd", border: "1px solid #0867ec", borderRadius: "4px", padding: "16px", fontSize: "12px" }}>
                    <div className='d-flex justify-content-center fw-bold mb-2'>
                        <div style={{ borderRadius: "50%", backgroundColor: "#0867ec", padding: "10px 12px" }} >
                            <Icon.Mail className="ficon my-auto" size={16} color="#FFFFFF" />
                        </div>
                    </div>
                    <div className='d-flex justify-content-center fw-bold mb-1' style={{ color: "#0867ec", fontSize: "14px" }}>
                        Check Your Email
                    </div>
                    <span style={{ color: "#666666" }}>{`We've sent a signup link to your registered email address. Please follow the link in your email to complete your account setup and access your courses.`}</span>
                </div>


            </ModalBody >
        </Modal >
    )

    const beforNoPaymentModal = (
        <Modal
            isOpen={noPaymentModal}
            backdrop={true}
            className="modal-dialog-centered modal-md thank-you-modal"
            style={{ maxWidth: "500px" }}
        >
            <div className="d-flex justify-content-end">
                <img
                    className="cursor-pointer"
                    src={CloseIcon}
                    height={24}
                    width={24}
                    alt=""
                    onClick={() => setNoPaymentModal(false)}
                />
            </div>
            {/* <ModalHeader>
                    </ModalHeader> */}
            <ModalBody className="pb-3 px-sm-3 thank-you-modal give-feedback">
                <div className='d-flex justify-content-center'>
                    <p style={{ fontSize: "20px", fontWeight: "bold", color: "#7ed321" }}>
                        International Payments Coming Soon
                    </p>
                </div>
                <div className="text-center modal-description mb-2">
                    <span>{`We currently accept payments only in Indian Rupees (INR). Our team is actively working on enabling support for international currencies to better serve our global users. This update will be available soon.`}</span>
                </div>
                <div className='mt-3' style={{ backgroundColor: "#cdffde", border: "1px solid #089237", color: "#089237", borderRadius: "4px", padding: "8px", fontSize: "12px" }}>
                    <span>{`We appreciate your understanding and patience as we enhance our platform to provide a seamless and secure payment experience for all users.`}</span>
                </div>
                <div className='mt-3' style={{ backgroundColor: "#e3f2fd", border: "1px solid #0867ec", borderRadius: "4px", padding: "16px", fontSize: "12px" }}>
                    <span style={{ color: "#666666" }}>{`If you have any questions or require assistance, please feel free to contact our support team mcn-spoort@techknowledge.io.`}</span>
                </div>


                <div className='mt-3 cursor-pointer' style={{ color: "#089237", borderRadius: "4px", padding: "8px", fontSize: "12px" }}>
                    <span>{`Thank you for choosing myCareerNext.`}</span>
                </div>

            </ModalBody >
        </Modal >
    )

    return (
        <div className='credit-course-info'>
            <div className=''>
                {loading && <Loader />}
                {modal && afterPaymentModal}
                {noPaymentModal && beforNoPaymentModal}
                <Row className="pricing-cards match-height gap-2 d-flex">
                    {cepData?.cta_section?.course_fee?.map((item) => <>
                        {subId === 'full' ? <Col className="payment-card" style={{ background: "#3e4a56" }}>
                            {item?.plan_type === 'full' && <div className="popular-badge">MOST POPULAR</div>}
                            <div className="plan-name">{item?.plan_type === 'full' ? 'Full Payment' : 'Installment Plan'}</div>
                            <div className="price">{symbol} {Number(item?.amount?.[String(localStorage.getItem('country_code')).toUpperCase()])} {item?.plan_type !== 'full' && <span className="price-multiplier">x2</span>}</div>
                            <div className="course-description text-white">Complete Course Fee (6 months training + 6 months internship)</div>

                            <div className='d-flex justify-content-between flex-column h-100'>
                                <div className="payment-section">
                                    <div className="payment-title">Payment Details:</div>
                                    <div className="payment-details text-white">
                                        {item?.plan_type === 'full' ? <>
                                            <div className="payment-row">
                                                <span>One-time payment</span>
                                                <span className="payment-amount">{symbol} {Number(item?.amount?.[String(localStorage.getItem('country_code')).toUpperCase()])}</span>
                                            </div>
                                        </> : <>
                                            <div className="payment-row">
                                                <span>1st Installment (At enrollment)</span>
                                                <span className="payment-amount">{symbol} {Number(item?.amount?.[String(localStorage.getItem('country_code')).toUpperCase()])}</span>
                                            </div>
                                            <div className="payment-row">
                                                <span>2nd Installment (After 50% course completion)</span>
                                                <span className="payment-amount">{symbol} {Number(item?.amount?.[String(localStorage.getItem('country_code')).toUpperCase()])}</span>
                                            </div>
                                        </>}
                                    </div>
                                </div>
                                <div className="features text-white">
                                    <div className="feature">
                                        <span className="checkmark">✓</span>
                                        <span>6 months comprehensive training</span>
                                    </div>
                                    <div className="feature">
                                        <span className="checkmark">✓</span>
                                        <span>6 months internship program</span>
                                    </div>
                                    <div className="feature">
                                        <span className="checkmark">✓</span>
                                        <span>Industry certification</span>
                                    </div>
                                    <div className="feature">
                                        <span className="checkmark">✓</span>
                                        <span>Expert mentorship</span>
                                    </div>
                                    <div className="feature">
                                        <span className="checkmark">✓</span>
                                        <span>Career placement assistance</span>
                                    </div>
                                    <div className="feature">
                                        <span className="checkmark">✓</span>
                                        <span>Lifetime course access</span>
                                    </div>
                                    {item?.plan_type !== 'full' && <div className="feature">
                                        <span className="checkmark">✓</span>
                                        <span>Flexible payment schedule</span>
                                    </div>}
                                </div>
                                <button className="enroll-btn" onClick={() => { clickOnEnroll({ paymentInfo: item?.plan_type, amount: Number(item?.amount?.[String(localStorage.getItem('country_code').toUpperCase())]) }) }}>{item?.plan_type === 'full' ? 'Enroll Now' : 'Enroll Now'}</button>
                            </div>
                        </Col> : (item?.plan_type === 'partial' ? <div className='d-flex justify-content-center align-items-center' >
                            <div style={{ width: "650px" }}>
                                <Col className="payment-card" style={{ background: "#3e4a56" }}>
                                    {<div className="popular-badge">2ND INSTALLMENT</div>}
                                    <div className="plan-name">{item?.plan_type === 'full' ? 'Full Payment' : 'Installment Plan'}</div>
                                    <div className="price">{symbol} {Number(item?.amount?.[String(localStorage.getItem('country_code')).toUpperCase()])} {item?.plan_type !== 'full' && <span className="price-multiplier">x2</span>}</div>
                                    <div className="course-description text-white">Complete Course Fee (6 months training + 6 months internship)</div>

                                    <div className='d-flex justify-content-between flex-column h-100'>
                                        <div className="payment-section">
                                            <div className="payment-title">Payment Details:</div>
                                            <div className="payment-details text-white">
                                                {item?.plan_type === 'full' ? <>
                                                    <div className="payment-row">
                                                        <span>One-time payment</span>
                                                        <span className="payment-amount">{symbol} {Number(item?.amount?.[String(localStorage.getItem('country_code')).toUpperCase()])}</span>
                                                    </div>
                                                </> : <>
                                                    <div className="payment-row">
                                                        <span>1st Installment (At enrollment)</span>
                                                        <span className="payment-amount">{symbol} {Number(item?.amount?.[String(localStorage.getItem('country_code')).toUpperCase()])}</span>
                                                    </div>
                                                    <div className="payment-row">
                                                        <span>2nd Installment (After 50% course completion)</span>
                                                        <span className="payment-amount">{symbol} {Number(item?.amount?.[String(localStorage.getItem('country_code')).toUpperCase()])}</span>
                                                    </div>
                                                </>}
                                            </div>
                                        </div>
                                        <div className="features text-white">
                                            <div className="feature">
                                                <span className="checkmark">✓</span>
                                                <span>6 months comprehensive training</span>
                                            </div>
                                            <div className="feature">
                                                <span className="checkmark">✓</span>
                                                <span>6 months internship program</span>
                                            </div>
                                            <div className="feature">
                                                <span className="checkmark">✓</span>
                                                <span>Industry certification</span>
                                            </div>
                                            <div className="feature">
                                                <span className="checkmark">✓</span>
                                                <span>Expert mentorship</span>
                                            </div>
                                            <div className="feature">
                                                <span className="checkmark">✓</span>
                                                <span>Career placement assistance</span>
                                            </div>
                                            <div className="feature">
                                                <span className="checkmark">✓</span>
                                                <span>Lifetime course access</span>
                                            </div>
                                            {item?.plan_type !== 'full' && <div className="feature">
                                                <span className="checkmark">✓</span>
                                                <span>Flexible payment schedule</span>
                                            </div>}
                                        </div>
                                        <button className="enroll-btn" onClick={() => { clickOnEnroll({ paymentInfo: "full", amount: Number(item?.amount?.[String(localStorage.getItem('country_code').toUpperCase())]) }) }}>{item?.plan_type === 'full' ? 'Enroll Now' : 'Enroll Now'}</button>
                                    </div>
                                </Col>
                            </div>
                        </div> : <> </>)}
                    </>)}

                </Row>
            </div>
        </div>
    )
}

export default Payment