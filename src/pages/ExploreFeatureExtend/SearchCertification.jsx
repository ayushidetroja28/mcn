import React, { useEffect, useRef, useState } from 'react';
import Accordion from "react-bootstrap/Accordion";
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Col } from 'reactstrap';
import { CERTIFICATION } from '../../assets';
import nextArrow from "../../assets/images/survey/next-arrow.png";
import prevArrow from "../../assets/images/survey/previous-arrow.png";
import ExtendTrainingsCard from '../../components/ExtendTrainingsCard/ExtendTrainingsCard';
import { getCertificateAPI } from '../../services/slices/certificationSlice';

const SearchCertification = ({ type }) => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [dataMain, setData] = useState([]);
    const [active, setActive] = useState(type === "ai" ? "1" : "2");
    const { getCertificateData } = useSelector((state) => state.certification)


    useEffect(() => {
        dispatch(getCertificateAPI());
    }, [])

    useEffect(() => {
        // setData(active === "1" ? [
        //     { title: "MCN certified AI & ML Practitioner Certification", tokens_required: "450", available: true, data: [{ key: 'Test', value: 1 }, { key: 'Training', value: 1 }, { key: 'Project', value: 0 }, { key: 'Interview', value: 0 }] },
        //     { title: "MCN certified Associate AI engineer", tokens_required: "550", available: true, data: [{ key: 'Test', value: 1 }, { key: 'Training', value: 0 }, { key: 'Project', value: 1 }, { key: 'Interview', value: 0 }] },
        //     { title: "MCN certified professional AI engineer", tokens_required: "650", available: true, data: [{ key: 'Test', value: 2 }, { key: 'Training', value: 0 }, { key: 'Project', value: 1 }, { key: 'Interview', value: 0 }] },
        //     { title: "MCN certified Expert AI engineer", tokens_required: "850", available: true, data: [{ key: 'Test', value: 4 }, { key: 'Training', value: 0 }, { key: 'Project', value: 2 }, { key: 'Interview', value: 1 }] },
        //     { title: "MCN certified Distinguish AI engineer", tokens_required: "1050", available: false }
        // ] : [
        //     { title: "MCN certified AI & ML Practitioner Certification", tokens_required: "450", available: true, data: [{ key: 'Test', value: 1 }, { key: 'Training', value: 1 }, { key: 'Project', value: 0 }, { key: 'Interview', value: 0 }] },
        //     { title: "MCN certified Associate ML engineer", tokens_required: "550", available: true, data: [{ key: 'Test', value: 1 }, { key: 'Training', value: 0 }, { key: 'Project', value: 1 }, { key: 'Interview', value: 0 }] },
        //     { title: "MCN certified professional ML engineer", tokens_required: "650", available: true, data: [{ key: 'Test', value: 2 }, { key: 'Training', value: 0 }, { key: 'Project', value: 1 }, { key: 'Interview', value: 0 }] },
        //     { title: "MCN certified Expert ML engineer", tokens_required: "850", available: true, data: [{ key: 'Test', value: 4 }, { key: 'Training', value: 0 }, { key: 'Project', value: 2 }, { key: 'Interview', value: 1 }] },
        //     { title: "MCN certified Distinguish ML engineer", tokens_required: "1050", available: false }
        // ])

        if (getCertificateData?.certifications) {
            setData(active === "1" ? getCertificateData?.certifications?.[`ai_certification`] : getCertificateData?.certifications?.[`ml_certification`])
        }
    }, [active, getCertificateData])
    const trainingRef = useRef();


    const onClickCard = (item) => {
        navigate(`/explore-extend/certificate/${item?.id}`);
    }


    // const onClickCard = (item) => {
    //     if (item.available === true) {
    //         setSelectedData(item);
    //         setModal(true);
    //         // if (localStorage.getItem("token")) {
    //         // } else {
    //         //     navigate('/signin/candidate');
    //         // }
    //     }
    // }

    return (
        <div>
            <Accordion>
                <Accordion.Item eventKey={`0`} key={0}>
                    <div className="">
                        <Accordion.Header>
                            <div className="w-100 d-flex">
                                <h1 className="header-2">{type === 'ai' ? 'AI ' : 'ML '}Certification</h1>
                            </div>
                        </Accordion.Header>
                        <Accordion.Body>
                            <div className="mx-3 d-flex justify-content-end gap-3">
                                <div className="dashboard-test-slider-image-container ">
                                    <img
                                        src={prevArrow}
                                        alt=""
                                        className="dashboard-test-slider-nav-image"
                                        onClick={() => (trainingRef.current.scrollLeft += -200)}
                                    />
                                </div>
                                <div className="dashboard-test-slider-image-container">
                                    <img
                                        src={nextArrow}
                                        alt=""
                                        className="dashboard-test-slider-nav-image"
                                        onClick={() => (trainingRef.current.scrollLeft += 200)}
                                    />
                                </div>
                            </div>
                            <div
                                className="attempted-test-cards-main-container attempted-test-dashboard-test-slider-container"
                                ref={trainingRef}
                            >
                                <div className="recommended-trainings-trainings-card-container dashboard-recommended-trainings-trainings-card-container">
                                    {(dataMain || []).map((item, index) => {
                                        return (
                                            <Col className="mt-2">
                                                <ExtendTrainingsCard
                                                    title={item?.name}
                                                    image={CERTIFICATION}
                                                    buttonText={'About Certification'}
                                                    // buttonText={item.available === false ? "Coming Soon.." : "About Certification"}
                                                    key={index}
                                                    coins={item.awards?.[2]?.amount || 500}
                                                    onClick={() => onClickCard(item)}
                                                />
                                            </Col>
                                        )
                                    })}
                                </div>
                            </div>
                        </Accordion.Body>
                    </div>




                </Accordion.Item>

            </Accordion>

        </div>
    )
}

export default SearchCertification