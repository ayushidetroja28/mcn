import moment from 'moment/moment';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import nextArrow from "../../assets/images/survey/next-arrow.png";
import prevArrow from "../../assets/images/survey/previous-arrow.png";
import ExtendProjectDetailItemSearch from '../../components/ExtendProjectDetailItemSearch/ExtendProjectDetailItemSearch';
import NoSurveys from '../../components/NoSurveys/NoSurveys';
import { setAssignmentDuration } from '../../services/slices/assignmentSlice';
import { setProjectDuration } from '../../services/slices/projectSlice';
import { searchListAPI } from '../../services/slices/searchSlice';
import Accordion from "react-bootstrap/Accordion";


const SearchProject = ({ assignment }) => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [searchListData, setSearchListData] = useState(null);
    const trainingRef = useRef();

    const { loading } = useSelector((state) => state.search)

    useEffect(() => {
        dispatch(searchListAPI({ type: assignment ? 'assignments' : 'projects', input: '', page: 1, count: 50 })).then((res) => setSearchListData(res?.data?.results))
    }, [])

    const handleView = (id, duration) => {
        dispatch(setProjectDuration(durationFind(duration)))
        if (assignment) {
            navigate(`/explore-extend/assignment/${id}`);
        } else {
            navigate(`/explore-extend/project/${id}`);
        }

    };

    function addDays(date, days) {
        var result = new Date(date);
        result.setDate(result.getDate() + days);
        return result;
    }

    const durationFind = (decimalTime) => {
        if (decimalTime) {
            let days = 0;
            let next = 1;
            let duration = decimalTime;
            let tomorrow;
            let today_hours = 19 - new Date().getHours();
            if (today_hours > 4) {
                let thisDay = moment().add(0, "days")._d.getDay();
                if (thisDay >= 1 && thisDay <= 5) {
                    duration = duration - 2;
                    days++;
                } else {
                    if (today_hours > 4) {
                        duration = duration - 4;
                        days++;
                    } else if (today_hours === 3) {
                        duration = duration - 3;
                        days++;
                    } else if (today_hours === 2) {
                        duration = duration - 2;
                        days++;
                    } else if (today_hours === 1) {
                        duration = duration - 1;
                        days++;
                    }
                }
            } else if (today_hours === 1) {
                duration = duration - 1;
                days++;
            }
            while (duration > 4) {
                tomorrow = moment().add(next, "days");
                let tomorrow_day = tomorrow._d.getDay();
                if (tomorrow_day >= 1 && tomorrow_day <= 5 && duration >= 2) {
                    duration = duration - 2;
                    days++;
                }
                if ((tomorrow_day === 0 || tomorrow_day === 6) && duration >= 4) {
                    duration = duration - 4;
                    days++;
                }
                next++;
            }
            return addDays(new Date(), days);
        }
    }

    return (
        <div>
            <Accordion>
                <Accordion.Item eventKey={`0`} key={0}>
                    <div className="">
                        <Accordion.Header>
                            <div className="w-100 d-flex">
                                <h1 className="header-2">{assignment ? 'Assignments' : 'Projects'}</h1>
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
                                    {(searchListData || []).map((project, index) => {
                                        if (project.project_type === "Individual" || assignment) {
                                            return (
                                                <ExtendProjectDetailItemSearch
                                                    key={index}
                                                    assignment={false}
                                                    title={project.name}
                                                    date={project.create_date}
                                                    type={project.project_type}
                                                    complete={project.status}
                                                    coins={project.tokens_required}
                                                    onClick={() => {
                                                        handleView(project.id, project.duration);
                                                        if (assignment) {
                                                            dispatch(setAssignmentDuration(project.duration));
                                                        }
                                                    }}
                                                />
                                            );
                                        }
                                    })}
                                </div>
                            </div>
                            {searchListData?.length === 0 && (
                                <div className="recommended-projects-no-data-container">
                                    <NoSurveys text={`No ${assignment ? 'assignments' : 'projects'} found`} />
                                </div>
                            )}
                        </Accordion.Body>
                    </div>
                </Accordion.Item>

            </Accordion>
        </div>
    )
}

export default SearchProject