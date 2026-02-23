import moment from 'moment';
import React, { useEffect, useRef, useState } from 'react';
import { Card } from 'react-bootstrap';
import * as Icon from "react-feather";
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Breadcrumb, BreadcrumbItem, Tooltip, UncontrolledTooltip } from "reactstrap";
import { COMPLETED_ACTIVITY, OVERALL_STATUS, TOTAL_ACTIVITY, TOTAL_TIMELINE } from '../../../assets';
import nextArrow from "../../../assets/images/survey/next-arrow.png";
import prevArrow from "../../../assets/images/survey/previous-arrow.png";
import { ButtonComponent, Loader } from '../../../components';
import CustomTableWithPage from '../../../components/Table/CustomTableWithPage';
import { getAssignmentDetails, getAssignmentInstance } from '../../../services/slices/assignmentSlice';
import { deleteCEP, getCEPActivities, getCEPSummary, getCEPUpcomingInprogressActivityAPI } from '../../../services/slices/cepSlice';
import { getProjectDetails, getProjectInstance, setProjectInstanceId } from '../../../services/slices/projectSlice';
import { firstCap, toLowerCase } from '../../../utils/utils';
import './index.scss';
import axios from 'axios';

const NewOverviewDetail = () => {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("");
    const [active, setActive] = useState(0);
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading, cep_summary, cep_activities, getCEPUpcomingInprogressActivityData } = useSelector((store) => store.cep);
    const testRef = useRef();

    useEffect(() => {
        if (id) {
            dispatch(getCEPSummary({ cep_plan_id: id }));
            dispatch(getCEPUpcomingInprogressActivityAPI({ cep_plan_id: id }));
            dispatch(getCEPActivities({ cep_plan_id: id, filter: filter, search: search }));
        }
    }, [id])

    useEffect(() => {
        dispatch(getCEPActivities({ cep_plan_id: id, filter: filter, search: search }));
    }, [filter, search])


    const DashboardBox = ({ icon, point, unit, name, box }) => (
        <Card className={`${box} ps-3 pe-5 py-4 card-content-main-shadow`}>
            <div className="d-flex">
                <div className="icon text-center my-auto ms-2">
                    <img src={icon} height={15} alt="" />
                </div>
                <div className="ms-3">
                    <div className='d-flex'>
                        <div className="box-points">{point}</div>
                        {unit && <div className="box-name" style={{ marginTop: "11px", marginLeft: "4px" }}>{unit}</div>}
                    </div>
                    <div className="box-name">{name}</div>
                </div>
            </div>
        </Card>
    );

    const statusDisplay = (status) => status == 'pending' ? 'status-orange' : status == 'confirmation pending' ? 'status-orange' : status == 'feedback pending' ? 'status-pink' : status == 'ongoing' ? 'status-blue' : status == 'done' ? 'status-green' : status == 'completed' ? 'status-green' : status == 'confirmed' ? 'status-green' : status == 'Assign' ? 'status-orange' : status == 'reject' ? 'status-red' : status == 'cancelled' ? 'status-red' : status == 'evaluating' ? 'status-pink' : status == 'reschedule' ? 'status-orange' : status == 'missed' ? 'status-red' : 'status-disable';

    const DataRows = () => (
        <>
            {(cep_activities || [])?.map((row, index) => (
                <tr key={index}>
                    <td className="text-center cursor-pointer" onClick={() => row?.is_locked === false && onClickActivity(row?.type, row?.resourceStatus, row?.activityId, row?.instanceId)}>{index + 1}</td>
                    <td>{firstCap(row?.type || "")}</td>
                    <td>
                        <div className='d-flex justify-content-start align-items-start'>
                            <span className={statusDisplay(toLowerCase(row?.status))}>
                                <div className='dot'></div>
                                <div className='status'>{row?.status || ""}</div>
                            </span>
                        </div>
                    </td>
                    <td className='' onClick={() => row?.is_locked === false && onClickActivity(row?.type, row?.resourceStatus, row?.activityId, row?.instanceId)}>
                        {row?.is_locked === false ? <div className='text-primary cursor-pointer '>
                            <u>{row?.name || ""}</u>
                        </div> : <>
                            <div className='text-secondary d-flex gap-1'>
                                <div>
                                    <Icon.Lock size={16} className="me-1" />
                                </div>
                                <div className='my-auto' id={`TooltipExample${index}`}>
                                    {row?.name || ""}
                                </div>
                                <UncontrolledTooltip
                                    placement="right"
                                    target={`TooltipExample${index}`}
                                >
                                    Unlocked after second installment.
                                </UncontrolledTooltip >
                            </div>
                        </>}
                    </td>
                    <td style={{ minWidth: "135px" }}>{row?.startDate ? moment(row?.startDate).format('MMM DD, yyyy') : '-'}</td>
                    <td style={{ minWidth: "135px" }}>{row?.endDate ? moment(row?.endDate).format('MMM DD, yyyy') : '-'}</td>
                    <td style={{ minWidth: "135px" }}>{row?.actualStartDate ? moment(row?.actualStartDate).format('MMM DD, yyyy') : '-'}</td>
                    <td style={{ minWidth: "135px" }}>{row?.actualEndDate ? moment(row?.actualEndDate).format('MMM DD, yyyy') : '-'}</td>
                </tr>
            ))}
        </>
    );

    const ColumnHeaders = () => (
        <>
            <th className="text-start header-radius">Sr No.</th>
            <th className="text-start">Activity</th>
            <th className="text-start">Activity Status</th>
            <th className="text-start">Activity Name</th>
            <th className="text-start">Start Date</th>
            <th className="text-start">End Date</th>
            <th className="text-start">Actual Start Date</th>
            <th className="text-start">Actual End Date</th>
        </>
    );

    const onClickActivity = (type, resourceStatus, activityId, instanceId) => {
        if (type === 'trainings') {
            handleTraining(instanceId, activityId, resourceStatus);
        } else if (type === 'assignments') {
            handleAssignment(instanceId, activityId, resourceStatus);
        } else if (type === 'projects') {
            handleProject(instanceId, activityId, resourceStatus);
        } else if (type === 'tests') {
            handleTest(instanceId, activityId, resourceStatus);
        } else if (type === 'interviews') {
            handleInterview(instanceId, resourceStatus);
        } else if (type === 'mentoring_sessions') {
            handleMentoring(instanceId, resourceStatus);
        } else if (type === 'coaching_sessions') {
            handleCoaching(instanceId, resourceStatus);
        }
    }


    const handleTraining = (instanceId, activityId, status) => {
        if (status === 'done') {
            navigate(`/completed_trainings`);
        } else if (status === 'pending') {
            instanceId ? navigate(`/trainings_in_progress/resume?id=${instanceId}`) : navigate(`/training_overview/start?id=${activityId}`);
        } else if (status === 'ongoing') {
            navigate(`/trainings_in_progress/resume?id=${instanceId}`);
        } else {
            navigate(`/training_overview/trainings`);
        }
    };
    const handleTest = (instanceId, activityId, status) => {
        if (status === 'pending') {
            navigate("/test/test_instructions/" + activityId + "/" + instanceId);
        } else if (status === 'Processing') {
            toast.info("We are evaluating your test!")
        } else if (status === 'done') {
            navigate("/attempted_test/results/" + instanceId);
        }
    };
    const handleProject = (instanceId, activityId, status) => {
        if (status === "pending") {
            dispatch(getProjectDetails(activityId)).then((res) => {
                dispatch(setProjectInstanceId(instanceId)).then((res) => {
                    if (activityId && instanceId) {
                        navigate(`/my_projects/view_project/${activityId}/${instanceId}`);
                    } else {
                        toast.error("Project id or instance id missing!")
                    }
                })
            });
        } else if (status === 'Ongoing') {
            dispatch(getProjectInstance(instanceId)).then((res) => {
                if (activityId && instanceId) {
                    navigate(`/my_projects/view_project/submit/${activityId}/${instanceId}`);
                } else {
                    toast.error("Project id or instance id missing!")
                }
            });
        } else if (status === 'Done') {
            if (activityId && instanceId) {
                navigate(`/my_projects/past_submitted_project/${instanceId}`);
            } else {
                toast.error("Project id or instance id missing!")
            }
        }
    };
    const handleAssignment = (instanceId, activityId, status) => {
        if (status === "pending") {
            dispatch(getAssignmentDetails(activityId)).then((res) => {
                if (activityId && instanceId) {
                    navigate(`/my_assignments/view_assignment/${activityId}/${instanceId}`);
                } else {
                    toast.error("Assignment id or instance id missing!")
                }
            });
        } else if (status === 'Ongoing') {
            dispatch(getAssignmentInstance(instanceId)).then((res) => {
                if (activityId && instanceId) {
                    navigate(`/my_assignments/view_assignment/submit/${activityId}/${instanceId}`);
                } else {
                    toast.error("Assignment id or instance id missing!")
                }
            });
        } else if (status === 'Done') {
            if (instanceId) {
                navigate(`/my_assignments/past_submitted_assignment/${instanceId}`);
            } else {
                toast.error("Assignment id or instance id missing!")
            }
        }
    };
    const handleInterview = (instanceId, status) => {
        if (status === 'done') {
            navigate(`/interview/past/details/${instanceId}`)
        } else if (status === 'accept') {
            navigate(`/interview/start/${instanceId}`);
        } else {
            navigate(`/interview/overview`);
        }
    };
    const handleMentoring = (instanceId, status) => {
        if (status === 'done') {
            navigate(`/mentor/past/details/${instanceId}`)
        } else if (status === 'accept') {
            navigate(`/mentor/start/${instanceId}`);
        } else {
            navigate(`/mentor/overview`);
        }
    };
    const handleCoaching = (instanceId, status) => {
        if (status === 'done') {
            navigate(`/coach/past/details/${instanceId}`)
        } else if (status === 'accept') {
            navigate(`/coach/start/${instanceId}`);
        } else {
            navigate(`/coach/overview`);
        }
    };

    const onClickCountinueLearning = (activity_type, instanceId, activityId, status) => {
        if (activity_type === "training") {
            handleTraining(instanceId, activityId, status);
        } if (activity_type === "test") {
            handleTest(instanceId, activityId, status);
        } if (activity_type === "project") {
            handleProject(instanceId, activityId, status);
        } if (activity_type === "assignment") {
            handleAssignment(instanceId, activityId, status);
        }
    }


    const clickOnCEP = () => {
        dispatch(deleteCEP()).then((res) => {
            if (res?.data?.statusCode === 200) {
                navigate("/cep_career_goals");

            }
        })
    }

    return (
        <div>
            {loading && <Loader />}
            <div className="pt-3 pb-1 bg-secondary bg-opacity-10 px-3 d-flex justify-content-between">
                <div>
                    <h6 className="mb-0 text-primary breadcum-title">{`CEP Detailed Plan`}</h6>
                    <span className="mb-0 text-secondary breadcum-subtitle">
                        <Breadcrumb>
                            <BreadcrumbItem tag="li" className="text-secondary">
                                <span className="mb-0" to={'/cep_overview'}>{'Overview'}</span>
                            </BreadcrumbItem>
                            <BreadcrumbItem tag="li" className="text-primary" active>
                                CEP Detailed Plan
                            </BreadcrumbItem>
                        </Breadcrumb>
                    </span>
                </div>
                <div>
                    <ButtonComponent
                        // type="submit"
                        name={"Regenarate CEP"}
                        size="sm"
                        btnWidth={"100%"}
                        onClick={() => { clickOnCEP() }}
                    />
                </div>
            </div>

            <div className="d-flex over-view-details mx-3 my-3 flex-wrap gap-2 projects-overview-top-container align-items-end">
                <DashboardBox
                    icon={TOTAL_ACTIVITY}
                    point={cep_summary?.totalActivities}
                    name="Total Activities"
                    box="received"
                />
                <DashboardBox
                    icon={COMPLETED_ACTIVITY}
                    point={cep_summary?.completedActivities}
                    name="Completed Activities"
                    box="given"
                />
                <DashboardBox
                    icon={TOTAL_TIMELINE}
                    point={cep_summary?.totalTimeline}
                    unit={"Days"}
                    name="Total Timeline"
                    box="avg-feedback"
                />
                <DashboardBox
                    icon={TOTAL_TIMELINE}
                    point={cep_summary?.remainingTimeline}
                    unit={"Days"}
                    name="Remaining"
                    box="avg-rating"
                />
                <DashboardBox
                    icon={OVERALL_STATUS}
                    point={cep_summary?.overallStatus}
                    name="Overall Status"
                    box="received"
                />
            </div>

            {(getCEPUpcomingInprogressActivityData?.in_progress?.length > 0 || getCEPUpcomingInprogressActivityData?.upcoming?.length > 0) && <div className='mx-3'>
                <Card className={`ps-3 pe-5 py-4 card-content-main-shadow cep-section-demo`}>
                    <div className="d-flex justify-content-between mb-3">
                        <div className="section-title">
                            {getCEPUpcomingInprogressActivityData?.in_progress?.length > 0 ? `🚀Continue Your Learning` : `🚀Start Your Next Activity`}
                        </div>
                        <div className='view-all'>
                            {/* View all in-progress activities */}
                            <div className="mx-3 mb-2 d-flex justify-content-end gap-3">
                                <div className="dashboard-test-slider-image-container ">
                                    <img
                                        src={prevArrow}
                                        alt=""
                                        className="dashboard-test-slider-nav-image"
                                        onClick={() => (testRef.current.scrollLeft += -200)}
                                    />
                                </div>
                                <div className="dashboard-test-slider-image-container">
                                    <img
                                        src={nextArrow}
                                        alt=""
                                        className="dashboard-test-slider-nav-image"
                                        onClick={() => (testRef.current.scrollLeft += 200)}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div
                        className="attempted-test-cards-main-container attempted-test-dashboard-test-slider-container"
                        ref={testRef}
                    >
                        <div className="w-100 recommended-trainings-trainings-card-container dashboard-recommended-trainings-trainings-card-container">
                            {getCEPUpcomingInprogressActivityData?.in_progress?.map((item) => <>
                                <div className="continue-card">
                                    <div className='h-100 d-flex justify-content-between flex-column'>
                                        <div>
                                            <div className={`activity-tag tag-${item?.activity_type || "training"}`}></div>
                                            <div className="card-header">
                                                <span className={`card-type type-${item?.activity_type || "training"}`}>{firstCap(item?.activity_type)}</span>
                                                <span className="status-badge status-progress">
                                                    <span>⏳</span>
                                                    <span>{firstCap(item?.status)}</span>
                                                </span>
                                            </div>
                                            <div className="activity-title">{item?.name}</div>
                                        </div>
                                        <button className="continue-btn" onClick={() => onClickCountinueLearning(item?.activity_type, item?.instance_id, item?.activity_id, item?.status)}>
                                            {item?.activity_type === "training" ? "Continue Training" : item?.activity_type === "assignment" ? "Continue Assignment" : item?.activity_type === "project" ? "Continue Project" : item?.activity_type === "test" ? "Start Test" : "Start"}
                                        </button>
                                    </div>
                                </div>
                            </>)}
                            {getCEPUpcomingInprogressActivityData?.upcoming?.map((item, index) => <>
                                {index < 5 && <div className="continue-card">
                                    <div className='h-100 d-flex justify-content-between flex-column'>
                                        <div>
                                            <div className={`activity-tag tag-${item?.activity_type || "training"}`}></div>
                                            <div className="card-header">
                                                <span className={`card-type type-${item?.activity_type || "training"}`}>{firstCap(item?.activity_type)}</span>
                                                <span className="status-badge status-progress">
                                                    <span>⏳</span>
                                                    <span>{firstCap(item?.status)}</span>
                                                </span>
                                            </div>
                                            <div className="activity-title">{item?.name}</div>
                                        </div>
                                        <button className="continue-btn" onClick={() => onClickCountinueLearning(item?.activity_type, item?.instance_id, item?.activity_id, item?.status)}>
                                            {item?.activity_type === "training" ? "Continue Training" : item?.activity_type === "assignment" ? "Continue Assignment" : item?.activity_type === "project" ? "Continue Project" : item?.activity_type === "test" ? "Start Test" : "Start"}
                                        </button>
                                    </div>
                                </div>}
                            </>)}

                            {/* <div className="continue-card">
                                <div className='h-100 d-flex justify-content-between flex-column'>
                                    <div>

                                        <div className="activity-tag tag-assignment"></div>
                                        <div className="card-header">
                                            <span className="card-type type-assignment">Assignment</span>
                                            <span className="status-badge status-progress">
                                                <span>⏳</span>
                                                <span>In Progress</span>
                                            </span>
                                        </div>
                                        <div className="activity-title">Basic Data Manipulation with Pandas</div>
                                    </div>

                                    <button className="continue-btn">Continue Assignment</button>
                                </div>


                            </div>
                            <div className="continue-card">
                                <div className='h-100 d-flex justify-content-between flex-column'>
                                    <div>

                                        <div className="activity-tag tag-test"></div>
                                        <div className="card-header">
                                            <span className="card-type type-test">Test</span>
                                            <span className="status-badge status-pending">
                                                <span>⚠️</span>
                                                <span>Not Started</span>
                                            </span>
                                        </div>
                                        <div className="activity-title">Computer Science Fundamentals</div>
                                    </div>

                                    <button className="continue-btn">Start Test</button>
                                </div>


                            </div>
                            <div className="continue-card">
                                <div className='h-100 d-flex justify-content-between flex-column'>
                                    <div>
                                        <div className="activity-tag tag-training"></div>
                                        <div className="card-header">
                                            <span className="card-type type-training">Training</span>
                                            <span className="status-badge status-progress">
                                                <span>⏳</span>
                                                <span>In Progress</span>
                                            </span>
                                        </div>
                                        <div className="activity-title">Complete Python from Scratch: Start your career in Python 3+</div>
                                    </div>

                                    <button className="continue-btn">Continue Training</button>
                                </div>

                            </div>
                            <div className="continue-card">
                                <div className='h-100 d-flex justify-content-between flex-column'>
                                    <div>

                                        <div className="activity-tag tag-assignment"></div>
                                        <div className="card-header">
                                            <span className="card-type type-assignment">Assignment</span>
                                            <span className="status-badge status-progress">
                                                <span>⏳</span>
                                                <span>In Progress</span>
                                            </span>
                                        </div>
                                        <div className="activity-title">Basic Data Manipulation with Pandas</div>
                                    </div>

                                    <button className="continue-btn">Continue Assignment</button>
                                </div>


                            </div>
                            <div className="continue-card">
                                <div className='h-100 d-flex justify-content-between flex-column'>
                                    <div>

                                        <div className="activity-tag tag-test"></div>
                                        <div className="card-header">
                                            <span className="card-type type-test">Test</span>
                                            <span className="status-badge status-pending">
                                                <span>⚠️</span>
                                                <span>Not Started</span>
                                            </span>
                                        </div>
                                        <div className="activity-title">Computer Science Fundamentals</div>
                                    </div>

                                    <button className="continue-btn">Start Test</button>
                                </div>


                            </div> */}


                        </div>
                    </div>
                    {/* {searchListData?.records?.length === 0 && (
                                                    <div className="recommended-projects-no-data-container">
                                                        <NoSurveys text={`No Tests found`} />
                                                    </div>
                                                )} */}


                </Card>
            </div>}

            <div className='d-flex justify-content-between mx-3 mt-2'>
                <h5 className='my-auto'>
                    CEP Detailed Plan
                </h5>
                <div className="search-box ms-3">
                    <div className="table-search-cep d-flex bg-white border border-1 border-black">
                        <Icon.Search className="ficon my-auto" size={16} />
                        <input
                            placeholder="Search your activity by name"
                            className="form-control"
                            onChange={(e) => {
                                setSearch(e.target.value)
                            }}
                            value={search}
                        //   onKeyDown={(e) => {
                        //     e.key === "Enter" && callSearchAPI()
                        //   }}
                        />

                    </div>
                </div>
            </div>



            <div className="btn-head upcoming-interview-btn-head my-3">
                <div
                    onClick={() => { setActive(0); setFilter("") }}
                    className={`cursor-pointer overview-tabs ${active === 0 ? "active" : ""}`}
                >
                    <span>All</span>
                </div>
                <div
                    onClick={() => { setActive(1); setFilter("tests") }}
                    className={`cursor-pointer overview-tabs ${active === 1 ? "active" : ""}`}
                >
                    <span>Test</span>
                </div>
                <div
                    onClick={() => { setActive(2); setFilter("trainings") }}
                    className={`cursor-pointer overview-tabs ${active === 2 ? "active" : ""}`}
                >
                    <span>Training</span>
                </div>
                <div
                    onClick={() => { setActive(3); setFilter("assignments") }}
                    className={`cursor-pointer overview-tabs ${active === 3 ? "active" : ""}`}
                >
                    <span>Assignment</span>
                </div>
                <div
                    onClick={() => { setActive(4); setFilter("projects") }}
                    className={`cursor-pointer overview-tabs ${active === 4 ? "active" : ""}`}
                >
                    <span>Project</span>
                </div>
                <div
                    onClick={() => { setActive(5); setFilter("interviews") }}
                    className={`cursor-pointer overview-tabs ${active === 5 ? "active" : ""}`}
                >
                    <span>Interview</span>
                </div>
                <div
                    onClick={() => { setActive(6); setFilter("coaching_sessions") }}
                    className={`cursor-pointer overview-tabs ${active === 6 ? "active" : ""}`}
                >
                    <span>Coach Session</span>
                </div>
                <div
                    onClick={() => { setActive(7); setFilter("mentoring_sessions") }}
                    className={`cursor-pointer overview-tabs ${active === 7 ? "active" : ""}`}
                >
                    <span>Mentor Session</span>
                </div>
                {/* <div
                    onClick={() => { setActive(8); setFilter("Missed") }}
                    className={`cursor-pointer overview-tabs ${active === 8 ? "active" : ""}`}
                >
                    <span>Missed</span>
                </div> */}
                {/* <div
                    onClick={() => { setActive(8) }}
                    className={`cursor-pointer overview-tabs ${active === 8 ? "active" : ""}`}
                >
                    <span>Missed</span>
                </div> */}

            </div>

            <CustomTableWithPage
                columnHeaders={<ColumnHeaders />}
                dataRows={<DataRows />}
                results={cep_activities}
            />
        </div>
    )
}

export default NewOverviewDetail