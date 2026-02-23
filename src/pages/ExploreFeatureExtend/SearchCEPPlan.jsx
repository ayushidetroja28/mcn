import { useEffect, useRef, useState } from 'react';
import Accordion from "react-bootstrap/Accordion";
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Col, Nav, NavItem, NavLink } from 'reactstrap';
import { CERTIFICATION } from '../../assets';
import nextArrow from "../../assets/images/survey/next-arrow.png";
import prevArrow from "../../assets/images/survey/previous-arrow.png";
import ExtendTrainingsCard from '../../components/ExtendTrainingsCard/ExtendTrainingsCard';
import { getCEPDataAPI } from '../../services/slices/cepSlice';

const SearchCEPPlan = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { getCEPData } = useSelector((state) => state.cep)
    const [active, setActive] = useState(0);
    const [mainData, setMainData] = useState([]);
    const toggle = (tab) => {
        if (active !== tab) {
            setActive(tab);
        }
    };

    useEffect(() => {
        dispatch(getCEPDataAPI());
    }, [])

    const trainingRef = useRef();


    const onClickCard = (item) => {
        navigate(`/explore-extend/plan/${item?.id}`);
    }

    useEffect(() => {
        if (getCEPData?.length > 0) {
            let a = [];
            getCEPData?.map((item, index) => {
                if (item?.plan_name === "PAHSUS Credit Plan") {
                    item?.description?.cta_section?.course_fee && a.push({ name: "Pahsus University", data: item })
                } else if (item?.plan_name === "Siddheshwar Credit Plan") {
                    a.push({ name: "Siddheshwar College", data: item })
                }
            })

            const groupedArray = Object.values(
                a.reduce((acc, { name, data }) => {
                    if (!acc[name]) {
                        acc[name] = { name, data: [] };
                    }
                    acc[name].data.push(data);
                    return acc;
                }, {})
            );
            setMainData(groupedArray);
        }
    }, [getCEPData])
    console.log("--------mainData-------", mainData);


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

    console.log("--------getCEPData---------", getCEPData);


    return (
        <div>
            <Accordion>
                <Accordion.Item eventKey={`0`} key={0}>
                    <div className="">
                        <Accordion.Header>
                            <div className="w-100 d-flex">
                                <h1 className="header-2">Credit Course</h1>
                            </div>
                        </Accordion.Header>
                        <Accordion.Body>
                            <div className="mx-3 d-flex justify-content-between">
                                <div>
                                    <Nav className="mb-0 cursor-pointer ">
                                        {mainData?.map((item, index) => <NavItem>
                                            <NavLink
                                                active={active === index}
                                                onClick={() => {
                                                    toggle(index);
                                                }}
                                                className={`py-3 ${active === index ? "text-primary feedback-nav-active" : "text-secondary"
                                                    }`}
                                            >
                                                <span className="ms-2">{item?.name}</span>
                                            </NavLink>
                                        </NavItem>)}


                                    </Nav>
                                </div>
                                <div className="d-flex gap-3 my-auto">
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
                            </div>
                            <div
                                className="attempted-test-cards-main-container attempted-test-dashboard-test-slider-container"
                                ref={trainingRef}
                            >
                                <div className="recommended-trainings-trainings-card-container dashboard-recommended-trainings-trainings-card-container">
                                    {(mainData?.[active]?.data || []).map((item, index) => {
                                        return (
                                            <Col className="mt-2">
                                                <ExtendTrainingsCard
                                                    title={item?.name}
                                                    image={CERTIFICATION}
                                                    buttonText={'About Plan'}
                                                    // buttonText={item.available === false ? "Coming Soon.." : "About Certification"}
                                                    key={index}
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

export default SearchCEPPlan