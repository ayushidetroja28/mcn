import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import moment from 'moment';
import { useEffect, useRef, useState } from 'react';
import * as Icon from "react-feather";
import { Helmet } from 'react-helmet';
import PhoneInput from 'react-phone-input-2';
import ReactPlayer from 'react-player';
import ReactReadMoreReadLess from "react-read-more-read-less";
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Col, Modal, ModalBody, Row } from 'reactstrap';
import { CloseIcon } from '../../assets';
import { ButtonComponent, Loader } from '../../components';
import { cleanCEPActions, createPaymentOrderAPI, getCEPByCEPPlanIDAPI, paymentNotReceiveMailAPI, savePaymentAPI, verifyPaymentAPI } from '../../services/slices/cepSlice';
import { firstCap } from '../../utils/utils';
import './CEPPlanDetailInfo.scss';
import axios from 'axios';


const CEPPlanDetailInfo = ({ value }) => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [displaySModal, setDisplaySModal] = useState(false);
    const [noPaymentModal, setNoPaymentModal] = useState(false);
    const [modal, setModal] = useState(false);

    const [email, setEmail] = useState("");
    const [first_name, setFirstName] = useState("");
    const [last_name, setLastName] = useState("");
    const [phone_number, setPhone] = useState("");
    const [cepData, setCEPData] = useState(null);
    const [video, setVideo] = useState("");
    const [amountInfo, setAmountInfo] = useState(null);
    const [paymentInfo, setPaymentInfo] = useState(null);
    const [currency, setCurrency] = useState(null);
    const [symbol, setSymbol] = useState(null);
    const [razorPayPaymentID, setRazorPayPaymentID] = useState("TXN123456789");
    const [paymentDate, setPaymentDate] = useState(moment(new Date()).format("YYYY-MM-DD"));
    function isValidEmail(email) {
        return /\S+@\S+\.\S+/.test(email);
    }
    const { loading, getCEPDetailByCEPPlanIDData } = useSelector((state) => state.cep)
    const bottomRef = useRef(null);
    const playVideo = useRef(false);

    const scrollToBottom = () => {
        if (bottomRef.current) {
            bottomRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' }); // 'end' scrolls to the end of the element
        }
    };
    useEffect(() => {
        setTimeout(() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }, 500);
    }, [])

    useEffect(() => {
        if (value?.label === 'IN') {
            setCurrency("INR"); setSymbol("₹");
        } else if (value?.label === 'SG') {
            setCurrency("SGD"); setSymbol("S$");
        } else if (value?.label === 'US') {
            setCurrency("USD"); setSymbol("$");
        } else if (value?.label === 'AU') {
            setCurrency("AUD"); setSymbol("A$");
        } else if (value?.label === 'UK') {
            setCurrency("GBP"); setSymbol("£");
        } else {
            setCurrency("INR"); setSymbol("₹");
        }
    }, [value])

    useEffect(() => {
        if (getCEPDetailByCEPPlanIDData) {
            setCEPData(getCEPDetailByCEPPlanIDData?.description);
            setVideo(getCEPDetailByCEPPlanIDData?.description?.main_section?.video || `https://player.vimeo.com/video/1128097046`)
            // setAmountInfo(getCEPDetailByCEPPlanIDData?.description?.cta_section?.course_fee?.amount);
        }
        return () => {
            setCEPData(null);
            setVideo("");
        };
    }, [getCEPDetailByCEPPlanIDData])


    useEffect(() => {
        dispatch(cleanCEPActions());
        dispatch(getCEPByCEPPlanIDAPI({ id: id }));
    }, [])

    const clickOnEnroll = ({ amount }) => {
        if (value?.label === 'IN') {
            setAmountInfo(amount)
            setDisplaySModal(true);
        } else {
            setNoPaymentModal(true);
        }

    }

    useEffect(() => {
        window.addEventListener('scroll', function () {
            const floatingBtn = document.querySelector('.floating-cta');
            const ctaSection = document.querySelector('.cta-section');
            const ctaSectionTop = ctaSection?.offsetTop;
            const scrollPosition = window.pageYOffset + window.innerHeight;
            if (floatingBtn) {
                if (scrollPosition >= ctaSectionTop) {
                    floatingBtn.style.display = 'none';
                } else {
                    floatingBtn.style.display = 'block';
                }
            }
        });
    }, [])

    const invite = (
        <Modal
            isOpen={displaySModal}
            toggle={() => {
                setDisplaySModal(!displaySModal);
            }}
            className="modal-dialog-centered modal-lg"
        >
            <ModalBody className="p-0 invite-modal">
                <div className="d-flex justify-content-between px-3 pt-4">
                    <div className="modal-name">Payment Details</div>
                    <img
                        className="cursor-pointer"
                        src={CloseIcon}
                        height={24}
                        width={24}
                        alt=""
                        onClick={() => {
                            setDisplaySModal(false);
                            setEmail("");
                        }}
                    />
                </div>

                <hr className="my-3" />
                <div className="text-center modal-description my-3" style={{ color: "#666666" }}>
                    <span>{`Please provide your information to countinue with secure checkout`}</span>
                </div>
                <Row className="px-3 pb-4 d-flex feedback">
                    <Col md='6' className='mt-2'>
                        <div className="email-label">First name</div>
                        <div className="email p-2">
                            <input
                                style={{ width: "100%" }}
                                id='first_name'
                                value={first_name}
                                placeholder="First name"
                                type="text"
                                className="ms-2 "
                                onChange={(e) => setFirstName(e.target.value)}
                            />
                        </div>
                    </Col>
                    <Col md='6' className="mt-2">
                        <div className="email-label">Last name</div>
                        <div className="email p-2">
                            <input
                                style={{ width: "100%" }}
                                id='last_name'
                                value={last_name}
                                placeholder="Last name"
                                type="text"
                                className="ms-2 "
                                onChange={(e) => setLastName(e.target.value)}
                            />
                        </div>
                    </Col>
                </Row>
                <div className="px-3 pb-4">
                    <Row className="d-flex">
                        <Col md='6' className='mt-2'>
                            <div className="email-label">Email</div>
                            <div className="email p-2">
                                <input
                                    style={{ width: "100%" }}
                                    id='email'
                                    value={email}
                                    placeholder="Email"
                                    type="email"
                                    className="ms-2 "
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </Col>

                        <Col md='6' className='mt-2'>
                            <div className="email-label">Phone number</div>
                            <PhoneInput
                                id='number'
                                country={'in'}
                                className="marginBottom select-connection-email-invite-input"
                                value={phone_number}
                                onChange={(e) => setPhone("+" + e)}
                            />
                        </Col>


                    </Row>
                </div>

                <div className="text-center modal-description my-3 d-flex justify-content-center align-items-center gap-1 px-3" style={{ color: "#666666" }}>
                    <Icon.Lock className="ficon my-auto" size={16} color="#c79c1f" />
                    <span>{`Your information is secure and encrypted`}</span>
                </div>
                <hr className="my-3" />
                <div className="m-3 d-flex justify-content-end">
                    <div className="send-invite-btn">
                        <ButtonComponent
                            onClick={() => {
                                setDisplaySModal(false);
                                handlePayment();
                            }}
                            className={isValidEmail(email) ? "enable" : "disable"}
                            disabled={(!isValidEmail(email) || !first_name || !last_name || !phone_number)}
                            name="PROCEED TO PAYMENT"
                        />
                    </div>
                </div>
            </ModalBody>
        </Modal>
    );

    const loadScript = (src) => {
        return new Promise((resolve) => {
            const script = document.createElement('script');
            script.src = src;
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };

    const handlePayment = async () => {
        const isScriptLoaded = await loadScript('https://checkout.razorpay.com/v1/checkout.js');
        if (!isScriptLoaded) {
            alert('Razorpay SDK failed to load. Please check your network.');
            return;
        }


        const payload = {
            "operation": "order_creation",
            "amount": amountInfo * 100,
            "currency": currency,
            "receipt": "receipt#1",
        }
        dispatch(createPaymentOrderAPI(payload)).then((res) => {
            // console.log("----res------", res);
            if (res?.status === 200) {
                let order_id = res?.data?.order_id

                const options = {
                    key: process.env.REACT_APP_RAZORPAY_API_KEY,
                    amount: amountInfo * 100,
                    currency: currency,
                    order_id: order_id,
                    name: "myCareerNext",
                    description: cepData?.main_section?.title || 'Generative AI Course',
                    image: 'https://s3mcnfiles.s3.ap-south-1.amazonaws.com/logo/Modern+Brand+Name+Initials+Typography+Logo.svg',
                    handler: async (response) => {
                        // console.log("-------response------", response);
                        dispatch(verifyPaymentAPI({
                            "operation": "order_verification",
                            "razorpay_order_id": order_id,
                            "razorpay_payment_id": response?.razorpay_payment_id,
                            "razorpay_signature": response?.razorpay_signature
                        })).then((resMain) => {
                            // console.log("-------resMain------", resMain);

                            if (resMain.status === 200) {
                                setRazorPayPaymentID(response?.razorpay_payment_id);
                                setPaymentDate(moment(new Date()).format("YYYY-MM-DD"));
                                try {
                                    dispatch(savePaymentAPI({
                                        "email": email,
                                        "first_name": first_name,
                                        "last_name": last_name,
                                        "phone": phone_number,
                                        "amount": amountInfo,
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
                        name: first_name + " " + last_name,
                        email: email,
                        contact: phone_number,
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

    const clickOnNotReceive = () => {
        dispatch(paymentNotReceiveMailAPI({
            "email": email || "ayushi.k@techknowledge.io",
            "first_name": first_name || "Test",
            "last_name": last_name || "User",
            "phone_number": phone_number || "+919737705040",
            "amount": symbol + " " + amountInfo,
            "transaction_id": razorPayPaymentID,
            "transaction_date_time": paymentDate,
            "cep_plan_id": getCEPDetailByCEPPlanIDData?.id,
            "tenant_id": getCEPDetailByCEPPlanIDData?.tenant_id,
            "plan_name": getCEPDetailByCEPPlanIDData?.plan_name || getCEPDetailByCEPPlanIDData?.plan_type
        })).then((res) => {
            if (res?.data?.statusCode === 200) {
                toast.success(res?.data.message)
                console.log("-------res------------", res);
                setModal(false);
            }

        })
    }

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
                    onClick={() => navigate('/')}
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
                <div className='mt-3' style={{ backgroundColor: "#fff3cd", border: "1px solid #9e812d", color: "#9e812d", borderRadius: "4px", padding: "8px", fontSize: "12px" }}>
                    <div className='d-flex justify-content-center fw-bold mb-1'>
                        <Icon.AlertTriangle className="ficon my-auto me-1" size={16} color="#9e812d" />
                        Important
                    </div>
                    <span>{`Please use only the signup link sent to your email. Direct signup on the platform will not activate your subscription properly.`}</span>
                </div>

                <div className='mt-3 cursor-pointer' style={{ color: "#ff0000", borderRadius: "4px", padding: "8px", fontSize: "12px" }} onClick={() => clickOnNotReceive()}>
                    <span>{`Did not receive the signup URL ?`}</span>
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

    const divRef = useRef();

    const handleDownloadPdf = async () => {
        if (divRef.current) {
            const canvas = await html2canvas(divRef.current);
            const imgData = canvas.toDataURL('image/png'); // or 'image/jpeg'

            const pdf = new jsPDF('p', 'mm', 'a4'); // portrait, millimeters, A4 size
            const imgWidth = 210; // A4 width in mm
            const pageHeight = 297; // A4 height in mm
            const imgHeight = (canvas.height * imgWidth) / canvas.width;
            let heightLeft = imgHeight;

            let position = 0;

            pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;

            while (heightLeft >= 0) {
                position = heightLeft - imgHeight;
                pdf.addPage();
                pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
                heightLeft -= pageHeight;
            }

            pdf.save(`${cepData?.main_section.title}.pdf`);
        }
    };
    const [ogData, setogData] = useState(null);

    useEffect(() => {
        if (cepData) {
            setogData({
                title: `${cepData?.main_section?.title} | myCareerNext`,
                description: cepData?.career_opportunities?.description,
                url: `https://mycareernext.com/explore-extend/plan/${id}`,
                image: 'https://s3mcnfiles.s3.ap-south-1.amazonaws.com/logo/Modern+Brand+Name+Initials+Typography+Logo.svg',
                siteName: 'myCareerNext',
            })
        }
    }, [cepData])


    const handleDownloadCode = async (url) => {
        try {
            const response = await fetch(url);
            const blob = await response.blob();
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = `${cepData?.main_section.title}.pdf`; // Rename it
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(link.href); // Clean up
        } catch (error) {
            console.error('Download failed:', error);
        }
    }

    return (
        <div>
            <Helmet>
                <meta property="og:title" content={ogData?.title} />
                <meta property="og:description" content={ogData?.description} />
                <meta property="og:url" content={ogData?.url} />
                <meta property="og:image" content={ogData?.image} />
                <meta property="og:site_name" content={ogData?.siteName} />
                <meta name="description" content={ogData?.description} />
            </Helmet>
            <link rel="canonical" href={`https://mycareernext.com/explore-extend/plan/${id}`} />
            <div className='credit-course-info'>
                {displaySModal && invite}
                {modal && afterPaymentModal}
                {noPaymentModal && beforNoPaymentModal}
                {loading && <Loader />}
                <section className="hero-section">
                    <div className="container">
                        <div className="hero-content">
                            <h2 className='fw-bold'>{cepData?.main_section.title}</h2>
                            <h5 className='mt-4'>Offered under</h5>
                            <h5 className='fw-bold mt-2'>{cepData?.main_section.offered_under}</h5>
                            <div className='d-flex justify-content-center align-items-center mt-4'>
                                <img className='rounded rounded-1' src={cepData?.main_section?.logo_url} height={150} />
                            </div>
                            <div className="course-highlights">
                                {cepData?.main_section.highlights?.map((item, index) => <>
                                    <div className="highlight-item" key={index}>
                                        <span className="highlight-number">{item?.number || 0}</span>
                                        <span className="highlight-text">{item?.text || ""}</span>
                                    </div>
                                </>)}
                            </div>
                        </div>
                    </div>
                </section>

                {video && <div className='px-2 pt-4 d-flex justify-content-center align-items-center'>

                    <div className=" video-wrapper-pahsus" style={{ width: "900px" }}>
                        <ReactPlayer
                            url={video}
                            controls
                            width={"100%"}
                            height={"100%"}
                            onReady={(data) => {
                                playVideo.current = true;
                            }}
                            playing={playVideo.current}
                        />

                    </div>
                </div>}

                <div className="main-content">
                    <div className="container">
                        <section className="section">
                            <h2 className='fw-bold'>Course Overview</h2>
                            <p><div dangerouslySetInnerHTML={{ __html: cepData?.course_overview.description }} /></p>

                            <div className="opportunities-list">
                                {cepData?.course_overview.cards?.map((item, index) => <>
                                    <div className="opportunity-item" key={`opp${index}`}>
                                        <h4>{item?.title}</h4>
                                        <p>{item?.description}</p>
                                    </div>
                                </>)}
                            </div>
                        </section>

                        <section className="section">
                            <h2 className='fw-bold'>Why Choose This Course?</h2>
                            <div className="benefits-list">
                                {cepData?.why_choose_course.benefits?.map((item, index) => <>
                                    <div className="benefit-item" key={`why${index}`}>
                                        <h4 className='fw-bold'>{item?.title}</h4>
                                        <p className='text-white'>{item?.description}</p>
                                    </div>
                                </>)}
                            </div>
                        </section>

                        <section className="section" ref={divRef} style={{ marginBottom: "25px" }}>
                            <h2 className='fw-bold'>Course Syllabus</h2>
                            <p>{cepData?.course_syllabus?.description}</p>

                            <table className="syllabus-table">
                                <thead>
                                    <tr>
                                        <th>Activity Type</th>
                                        <th>Activity Name</th>
                                        <th>Syllabus</th>
                                        <th>Duration</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {cepData?.course_syllabus.activities?.map((item, index) => <>
                                        <tr key={`table${index}`}>
                                            <td><span className={`activity-type ${item?.type}`}>{firstCap(item?.type)}</span></td>
                                            <td style={{ width: "30%" }}>{item?.name}</td>
                                            <td style={{ width: "50%" }}>
                                                <ReactReadMoreReadLess
                                                    charLimit={100}
                                                    readMoreClassName="text-primary"
                                                    readLessClassName="text-primary"
                                                    readMoreText={"Read more"}
                                                    readLessText={"Read less"}
                                                >
                                                    {item?.syllabus || item?.description}
                                                </ReactReadMoreReadLess>
                                            </td>
                                            <td>{item?.duration ? `${item?.duration} hr` : '1hr'}</td>
                                        </tr>
                                    </>)}
                                </tbody>
                            </table>

                        </section>
                        <div className='d-flex justify-content-center align-items-center'>
                            <span className={`activity-type training cursor-pointer`} onClick={() => handleDownloadCode(cepData?.main_section?.pdf_url)}>Download Syllabus</span>
                        </div>

                        {cepData?.examination_structure !== null && <section className="section">
                            <h2 className='fw-bold' >Examination Structure</h2>
                            <div className="exam-details">

                                <div className="total-marks-highlight">
                                    <h3>{cepData?.examination_structure?.total_marks?.value}</h3>
                                    <p className='text-center text-white'>{cepData?.examination_structure.total_marks.description}</p>
                                </div>

                                <h4>Assessment Breakdown</h4>
                                <div className="exam-breakdown">
                                    {cepData?.examination_structure.assessment_breakdown?.map((item, index) => <>
                                        <div className="exam-item" key={`assessment${index}`}>
                                            <div className="exam-score">{item?.score || 0}</div>
                                            <h5>{item?.title}</h5>
                                            <p>{item?.description}</p>
                                        </div>
                                    </>)}

                                </div>

                                <div className="passing-criteria">
                                    <h4>{cepData?.examination_structure?.passing_criteria?.title}</h4>
                                    <p className='text-center'>{cepData?.examination_structure?.passing_criteria?.description}</p>
                                    <div className="passing-breakdown">
                                        {cepData?.examination_structure?.passing_criteria?.requirements?.map((item, index) => <>
                                            <div className="passing-item" key={`passing${index}`}>
                                                <span className="passing-score">{item?.score}</span>
                                                <span className="passing-label">{item?.label}</span>
                                            </div>
                                        </>)}

                                    </div>
                                </div>
                            </div>
                        </section>}

                        <section className="section">
                            <h2 className='fw-bold'>Employment & Entrepreneurship Opportunities</h2>
                            <p>{cepData?.career_opportunities?.description}</p>

                            <div className="opportunities-list">
                                {cepData?.career_opportunities?.opportunities?.map((item, index) => <>
                                    <div className="opportunity-item" key={`career${index}`}>
                                        <h4>{item?.title}</h4>
                                        <p>{item?.description}</p>
                                    </div>
                                </>)}
                            </div>
                        </section>

                        <section className="section">
                            <h2 className='fw-bold' >What Students Will Gain</h2>
                            <div className="students-gain-grid">
                                {cepData?.students_gain.gains?.map((item, index) => <>
                                    <div className="gain-card" key={`gain${index}`}>
                                        <div className="gain-icon">{item?.icon}</div>
                                        <h4>{item?.title}</h4>
                                        <p>{item?.description}</p>
                                    </div>
                                </>)}
                            </div>
                        </section>
                    </div>
                </div>

                {cepData?.cta_section?.course_fee ? <section className="cta-section mb-5" ref={bottomRef}>
                    <div className="container">
                        <h4 className='fw-bold'>Ready to Shape the Future with AI?</h4>
                        <p className='text-white mt-2'>{cepData?.cta_section?.description}</p>

                        <Row className={`pricing-cards match-height gap-2 d-flex ${cepData?.cta_section?.course_fee?.length === 1 ? " justify-content-center align-items-center" : ""}`}>
                            {cepData?.cta_section?.course_fee?.map((item) => <>

                                <Col className="payment-card" style={{ maxWidth: "650px" }}>
                                    {item?.plan_type === 'full' && <div className="popular-badge">MOST POPULAR</div>}
                                    <div className="plan-name">{item?.plan_type === 'full' ? 'Full Payment' : 'Installment Plan'}</div>
                                    <div className="price">{symbol} {Number(item?.amount?.[value?.label || 'IN'])} {item?.plan_type !== 'full' && <span className="price-multiplier">x2</span>}</div>
                                    <div className="course-description">{item?.description}</div>

                                    <div className='d-flex justify-content-between flex-column h-100'>
                                        <div className="payment-section">
                                            <div className="payment-title">Payment Details:</div>
                                            <div className="payment-details">
                                                {item?.plan_type === 'full' ? <>
                                                    <div className="payment-row">
                                                        <span>One-time payment</span>
                                                        <span className="payment-amount">{symbol} {Number(item?.amount?.[value?.label || 'IN'])}</span>
                                                    </div>
                                                </> : <>
                                                    <div className="payment-row">
                                                        <span>1st Installment (At enrollment)</span>
                                                        <span className="payment-amount">{symbol} {Number(item?.amount?.[value?.label || 'IN'])}</span>
                                                    </div>
                                                    <div className="payment-row">
                                                        <span>2nd Installment (After 50% course completion)</span>
                                                        <span className="payment-amount">{symbol} {Number(item?.amount?.[value?.label || 'IN'])}</span>
                                                    </div>
                                                </>}
                                            </div>
                                        </div>
                                        <div className="features">
                                            <div className="feature">
                                                <span className="checkmark">✓</span>
                                                <span>3 months comprehensive training</span>
                                            </div>
                                            <div className="feature">
                                                <span className="checkmark">✓</span>
                                                <span>3 months internship program</span>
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
                                        <button className="enroll-btn" onClick={() => { setPaymentInfo(item?.plan_type); clickOnEnroll({ amount: Number(item?.amount?.[value?.label || 'IN']) }) }}>{item?.plan_type === 'full' ? 'Enroll Now' : 'Enroll Now'}</button>
                                    </div>
                                </Col>
                            </>)}

                        </Row>
                        {/* <div className="cta-button" onClick={() => clickOnEnroll()}>Enroll Now</div> */}
                    </div>
                </section> : <>
                    <section className="cta-section mb-5" ref={bottomRef}>
                        <div className="container">
                            <h4 className='fw-bold'>Ready to Shape the Future with AI?</h4>
                            <p className='text-white mt-2'>{cepData?.cta_section?.description}</p>

                            <Row className={`pricing-cards match-height gap-2 d-flex justify-content-center align-items-center`}>
                                <Col className="payment-card" style={{ maxWidth: "650px" }}>
                                    <div className="plan-name">{"Coming Soon.."}</div>
                                </Col>
                            </Row>



                            {/* <div className="cta-button" onClick={() => clickOnEnroll()}>Enroll Now</div> */}
                        </div>
                    </section>
                </>}

                <div className="floating-cta">
                    <div className="cta-button" onClick={() => scrollToBottom()}>Enroll Now</div>
                </div>


            </div>
        </div>
    )
}

export default CEPPlanDetailInfo