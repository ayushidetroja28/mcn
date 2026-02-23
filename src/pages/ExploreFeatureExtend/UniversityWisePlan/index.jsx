import React, { useEffect, useRef, useState } from 'react'
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { getCEPDataAPI } from '../../../services/slices/cepSlice';
import '../CEPPlanDetailInfo.scss';
import MainHeaderLinks from '../../LandingPage/MainHeaderLinks';
import SignupSigninDropdown from '../../LandingPage/SignupSigninDropdown';
import FooterContent from '../../LandingPage/FooterContent';
import { Col, Row } from 'reactstrap';
import ReactPlayer from 'react-player';

const UniversityWisePlan = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { getCEPData } = useSelector((state) => state.cep)
    const [value, setValue] = useState(null);
    const [mainData, setMainData] = useState([]);
    const [symbol, setSymbol] = useState(null);


    useEffect(() => {
        if (value?.label === 'IN') {
            setSymbol("₹");
        } else if (value?.label === 'SG') {
            setSymbol("S$");
        } else if (value?.label === 'US') {
            setSymbol("$");
        } else if (value?.label === 'AU') {
            setSymbol("A$");
        } else if (value?.label === 'UK') {
            setSymbol("£");
        }
    }, [value])
    const { id } = useParams();

    useEffect(() => {
        dispatch(getCEPDataAPI());
    }, [])

    const trainingRef = useRef();


    const onClickCard = (item) => {
        navigate(`/explore-extend/plan/${item?.data?.id}`);
    }

    useEffect(() => {
        if (getCEPData?.length > 0) {
            let a = [];
            getCEPData?.map((item, index) => {
                if (id === 'pahsus') {
                    if (item?.plan_name === "PAHSUS Credit Plan") {
                        item?.description?.cta_section?.course_fee && a.push({ name: "Pahsus University", data: item })
                    }
                } else {
                    if (item?.plan_name === "Siddheshwar Credit Plan") {
                        a.push({ name: "Siddheshwar College", data: item })
                    }
                }

            })


            setMainData(a);
        }
    }, [getCEPData])

    return (
        <div>
            <div className='landing-page'>
                <div className="main position-fixed top-0 top-bar" style={{ background: "#FFFFFF", zIndex: 10 }}>
                    <div className="logWrapper cursor-pointer" onClick={() => navigate("/")}>

                        <span className="myCareerNext">
                            <span className="my-text text-primary">my</span>
                            <span className="career-text text-warning">CareerNext</span>
                        </span>
                    </div>
                    <MainHeaderLinks />
                    <SignupSigninDropdown setValue={setValue} value={value} />
                </div>
            </div>

            <div className='padding-top-responsive-pahsus px-2'>

                <div className=" video-wrapper-pahsus">
                    <ReactPlayer
                        url='https://player.vimeo.com/video/1128097046'
                        controls
                        width={"100%"}
                        height={"100%"}
                    />
                </div>
            </div>
            <div className=''>
                <div className='match-candidate-filter extend-top-margin extend-left-right-margin' >
                    {mainData?.map((item) => <>
                        <div className='credit-course-info mt-3'>
                            <section className="uni-plan-hero-section">
                                <div className="container">
                                    <div className="hero-content">
                                        <h2 className='fw-bold'>{item?.data?.description?.main_section.title}</h2>
                                        <h5 className='mt-4'>Offered under</h5>
                                        <h5 className='fw-bold mt-2'>{item?.data?.description?.main_section.offered_under}</h5>
                                        <div className='d-flex justify-content-center align-items-center mt-4'>
                                            <img className='rounded rounded-1' src={item?.data?.description?.main_section?.logo_url} height={150} />
                                        </div>
                                    </div>
                                </div>
                            </section>

                            <div className="uni-plan-bottom-hero-section">
                                <Row className='match-height gy-2'>
                                    {item?.data?.description?.main_section.highlights?.map((item2, index) => <>
                                        <Col md="3" className="uniplan-item mt-2" key={index}>
                                            <span className="exam-score">{item2?.number || 0}</span>
                                            <p >{item2?.text || ""}</p>
                                        </Col>
                                    </>)}
                                </Row>





                                <div className="main-content" style={{ padding: "0px" }}>
                                    <div className="container">
                                        <section className="section">
                                            <h2 className='fw-bold'>Course Overview</h2>
                                            <p><div dangerouslySetInnerHTML={{ __html: item?.data?.description?.course_overview.description }} /></p>

                                            <div className="opportunities-list-2">
                                                {item?.data?.description?.course_overview.cards?.map((item, index) => <>
                                                    <div className="opportunity-item" key={`opp${index}`}>
                                                        <h4 className='text-start'>{item?.title}</h4>
                                                        <p>{item?.description}</p>
                                                    </div>
                                                </>)}
                                            </div>
                                        </section>

                                        <section className="section">
                                            <h2 className='fw-bold'>Why Choose This Course?</h2>
                                            <div className="benefits-list-2">
                                                {item?.data?.description?.why_choose_course.benefits?.map((item, index) => <>
                                                    <div className="benefit-item" key={`why${index}`}>
                                                        <h4 className='fw-bold'>{item?.title}</h4>
                                                        <p className='text-white'>{item?.description}</p>
                                                    </div>
                                                </>)}
                                            </div>
                                        </section>

                                    </div>
                                </div>

                                <section className="section">
                                    <h2 className='fw-bold' >What Students Will Gain</h2>
                                    <div className="students-gain-grid-2">
                                        {item?.data?.description?.students_gain.gains?.map((item, index) => <>
                                            <div className="gain-card" key={`gain${index}`}>
                                                <div className="gain-icon">{item?.icon}</div>
                                                <h4 className='text-start'>{item?.title}</h4>
                                                <p>{item?.description}</p>
                                            </div>
                                        </>)}
                                    </div>
                                </section>

                                {/* <div className='d-flex justify-content-center align-items-center fw-bold'>
                                    {symbol} {item?.data?.description?.cta_section?.course_fee?.[0]?.amount?.[value?.label]}
                                </div> */}
                                <div className='mt-3'>
                                    <button style={{ width: "250px" }} className="enroll-btn" onClick={() => { onClickCard(item) }}>VIEW DETAILS</button>
                                </div>

                            </div>


                        </div>
                        <hr className='border-1 border-black my-3' />
                    </>)}
                </div>
            </div>
            <FooterContent />
        </div>

    )
}

export default UniversityWisePlan