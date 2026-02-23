import React, { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import nextArrow from "../../assets/images/survey/next-arrow.png";
import prevArrow from "../../assets/images/survey/previous-arrow.png";
import ExtendInterviewerCard from '../../components/ExtendInterviewerCard/ExtendInterviewerCard';
import NoSurveys from '../../components/NoSurveys/NoSurveys';
import { searchListAPI } from '../../services/slices/searchSlice';
import { firstCap } from '../../utils/utils';
import DetailsModal from '../Sessions/ScheduleInterview/Steps/Modal/DetailsModal';
import Accordion from "react-bootstrap/Accordion";

const ListInterviewer = ({ setValue, data, setModule }) => {

    const dispatch = useDispatch();
    const location = useLocation();
    const navigate = useNavigate();

    const [searchListData, setSearchListData] = useState(null);
    const trainingRef = useRef();


    useEffect(() => {
        dispatch(searchListAPI({ type: data.type === "interview" ? "interviewer" : data.type, input: '', page: 1, count: 50 })).then((res) => setSearchListData(res?.data?.results))
    }, [])


    const [modalShow, setModalShow] = useState(false);
    const [selectedData, setSelectedData] = useState();
    const [selectedID, setSelectedID] = useState();

    const clickInterviewer = (e) => {
        if (localStorage.getItem('token')) {
            let a = {};
            let b = [];
            if (e.skill?.length > 0) {
                e.skill?.map((item) => {
                    b.push({ label: item?.name, value: `${item?.name}_${item?.id}` })
                })
            }
            a.interviewer_id = e.user_id;
            setSelectedID(e.user_id);
            a.time_slots = JSON.parse(e.time_slot);
            a.token = e.tokens_required;
            a.designation = e.designation;
            a.skill = b;
            setValue(a);
            setModule(true);
        } else {
            // localStorage.setItem("user_type", "candidate");
            navigate("/signin");
        }
    };

    const clickToView = (e) => {
        setSelectedData(e);
        setModalShow(true);
    };

    return (
        <div>
            <Accordion>
                <Accordion.Item eventKey={`0`} key={0}>
                    <div className="">
                        <Accordion.Header>
                            <div className="w-100 d-flex">
                                <h1 className="header-2">{data.type === "interview" ? "Interviewer" : firstCap(data.type)}</h1>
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
                                    {(searchListData || []).map((radio, idx) => (
                                        <ExtendInterviewerCard
                                            name={radio?.first_name ? `${radio?.first_name + " " + radio?.last_name}` : ''}
                                            key={idx}
                                            title={radio?.designation}
                                            rating={4.5}
                                            companyName={radio?.current_company}
                                            experience={(radio?.total_experience || 0) + " years"}
                                            coins={radio?.tokens_required || 0}
                                            btn_name={`${selectedID === radio.user_id ? 'SELECTED' : 'SELECT'}`}
                                            btn2_name={"VIEW"}
                                            onClick={() => clickInterviewer(radio)}
                                            onClickBtn2={() => clickToView(radio)} />))}
                                </div>
                            </div>
                            {searchListData?.length === 0 && (
                                <div className="recommended-projects-no-data-container">
                                    <NoSurveys text={`No ${data.type === "interview" ? "interviewer" : data.type} found`} />
                                </div>
                            )}
                        </Accordion.Body>
                    </div>

                </Accordion.Item>

            </Accordion>
            <DetailsModal
                selectedData={selectedData}
                show={modalShow}
                onHide={() => setModalShow(false)}
                data={data}
            />
        </div>
    )
}

export default ListInterviewer