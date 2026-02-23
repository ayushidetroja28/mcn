import moment from "moment";
import { useEffect, useState } from "react";
import { Button } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import Select from "react-select";
import { toast } from "react-toastify";
import { Badge, Col, Nav, NavItem, NavLink, Row, Table } from "reactstrap";
import { Avatar, NoFeedback } from "../../../assets";
import assignment from "../../../assets/images/survey/assignments-active.png";
import coaching from "../../../assets/images/survey/coaching-active.png";
import interview from "../../../assets/images/survey/interview-active.png";
import mentoring from "../../../assets/images/survey/mentoring-active.png";
import projects from "../../../assets/images/survey/projects-active.png";
import tests from "../../../assets/images/survey/tests-active.png";
import trainingsActive from "../../../assets/images/survey/trainings-active.png";
import { ButtonComponent, Loader } from "../../../components";
import CircleProgressWithRange from "../../../components/FeedbackCircleProgress/CircleProgressWithRange";
import CustomPagination from "../../../components/Table/CustomTable";
import { getMatchCandidates, showInterestAPI, updateInterestAPI } from "../../../services/slices/jobSlice";
import { dummyImage, firstCap } from "../../../utils/utils";
import '../index.scss';
import InterviewConfirmModal from "../matchCandidateSchedule/Steps/Modal/InterviewConfirmModal";



export default function InternalCandidateList() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    // const id = location.search.replaceAll("?id=", "");
    const { id } = useParams();

    const { matchCandidateFilter, loading, getMatchCandidatesData } = useSelector((state) => state.job);
    const [checked, setChecked] = useState(false);
    const [selectedData, setSelectedData] = useState([]);
    const [match_data, setMatchData] = useState([]);
    const [job_data, setJOBData] = useState(null);
    const [perPage, setPerPage] = useState(12);
    const [currentPage, setCurrentPage] = useState(1);
    const [option, setOption] = useState("");
    const [modal, setModal] = useState(false);
    const [mainData, setMainData] = useState(null);
    const [totalUploadData, setTotalUploadData] = useState(0);

    useEffect(() => {
        if (getMatchCandidatesData?.job?.total_candidate) {
            setTotalUploadData(getMatchCandidatesData?.job?.total_candidate);
        }
        if (getMatchCandidatesData?.matching_candidates) {
            let a = [];
            getMatchCandidatesData?.matching_candidates?.map((item) => {
                let activity = [];
                let tabs = [];
                item?.candidate?.activities?.map((act) => {
                    if (act?.count > 0) {
                        let activity_type = act?.activity === "tests" ? "Test" : act?.activity === "projects" ? "Project" : act?.activity === "assignments" ? "Assignment" : act?.activity === "trainings" ? "Training" : act?.activity === "interviews" ? "Interview" : act?.activity === "mentor" ? "Mentor Session" : act?.activity === "coach" ? "Coach Session" : "";

                        if (act?.activity === "tests") {
                            tabs.push({ active: act?.activity, name: "Test" })
                        } else if (act?.activity === "projects") {
                            tabs.push({ active: act?.activity, name: "Project" })
                        } else if (act?.activity === "assignments") {
                            tabs.push({ active: act?.activity, name: "Assignment" })
                        } else if (act?.activity === "trainings") {
                            tabs.push({ active: act?.activity, name: "Training" })
                        } else if (act?.activity === "interviews") {
                            tabs.push({ active: act?.activity, name: "Interview" })
                        } else if (act?.activity === "mentor") {
                            tabs.push({ active: act?.activity, name: "Mentor Session" })
                        } else if (act?.activity === "coach") {
                            tabs.push({ active: act?.activity, name: "Coach Session" })
                        }


                        let details = [];
                        act?.details?.map((detail) => {
                            let activity_name = act?.activity === "tests" ? detail?.test_name
                                : act?.activity === "projects" ? detail?.project_name
                                    : act?.activity === "assignments" ? detail?.assignment_name
                                        : act?.activity === "trainings" ? detail?.training_name
                                            : (act?.activity === "interviews" || act?.activity === "mentor" || act?.activity === "coach") ? detail?.subject : "";

                            let activity_score = act?.activity === "tests" ? `${detail?.obtained_marks}/${detail?.total_marks}`
                                : act?.activity === "projects" ? `${detail?.result || 0}/100`
                                    : act?.activity === "assignments" ? `${detail?.result || 0}/100`
                                        : act?.activity === "trainings" ? "-" : (act?.activity === "interviews" || act?.activity === "mentor" || act?.activity === "coach") ? `${detail?.feedback === null ? 0 : JSON.parse(detail?.feedback?.feedback)?.scores_data?.[0]?.total_score || 0}/100` : "";

                            let activity_date = act?.activity === "tests" ? detail?.completed_on
                                : act?.activity === "projects" ? detail?.submit_date
                                    : act?.activity === "assignments" ? detail?.submit_date
                                        : act?.activity === "trainings" ? detail?.training_taken_on : (act?.activity === "interviews" || act?.activity === "mentor" || act?.activity === "coach") ? detail?.interview_date : "";

                            let activity_icon = act?.activity === "tests" ? tests
                                : act?.activity === "projects" ? projects
                                    : act?.activity === "assignments" ? assignment
                                        : act?.activity === "trainings" ? trainingsActive
                                            : act?.activity === "mentor" ? mentoring
                                                : act?.activity === "coach" ? coaching
                                                    : act?.activity === "interviews" ? interview : "";

                            details.push({
                                id: detail?.id,
                                icon: activity_icon,
                                type: activity_type,
                                name: activity_name,
                                score: activity_score,
                                date: moment(activity_date).format('MMM DD,YYYY'),
                                status: "Completed",
                            })
                        })
                        activity.push({
                            activity_type: act?.activity,
                            count: act?.count,
                            details: details,
                        })
                    }
                })
                a.push({
                    "checked": false,
                    "candidate": {
                        "id": item?.candidate?.id,
                        "first_name": item?.candidate?.first_name,
                        "last_name": item?.candidate?.last_name,
                        "active_from": item?.candidate?.active_from_days,
                        "profile_photo": item?.candidate?.profile_photo,
                        'current_designation': item?.candidate?.current_designation,
                        'current_company_name': item?.candidate?.current_company,
                        "skills": item?.candidate?.skills,
                        "experience_years": item?.candidate?.experience_years || 0,
                        "location": item?.candidate?.location,
                        "job_type_preference": item?.candidate?.job_type_preference || "",
                        "match_details": item?.candidate?.match_details,
                        "activities": activity,
                        "tabs": tabs,
                        "active_tab": tabs?.length > 0 ? tabs?.[0]?.active : 0
                    },
                    "relevance_score": item?.relevance_score,
                    "job_tracking_status": item?.candidate?.job_tracking_status,
                    "job_activity_status": item?.candidate?.job_activity_status,
                })
            })
            setMatchData(a);
        }
        if (getMatchCandidatesData?.job?.id) {
            setJOBData({
                "id": getMatchCandidatesData?.job?.id,
                "title": getMatchCandidatesData?.job?.title,
                "description": getMatchCandidatesData?.job?.description,
                "required_skills": getMatchCandidatesData?.job?.required_skills, "preferred_skills": getMatchCandidatesData?.job?.preferred_skills,
                "experience_required_years": getMatchCandidatesData?.job?.experience_required_years,
                "job_type": getMatchCandidatesData?.job?.job_type,
                "location": getMatchCandidatesData?.job?.location,
                "education": getMatchCandidatesData?.job?.education,
                "activity": getMatchCandidatesData?.job?.activities || []
            })
        }
    }, [getMatchCandidatesData])

    useEffect(() => {
        let payload = getPayload(matchCandidateFilter, currentPage);
        dispatch(getMatchCandidates(payload))
    }, [id])

    useEffect(() => {
        if (matchCandidateFilter) {
            let payload = getPayload(matchCandidateFilter, currentPage);
            dispatch(getMatchCandidates(payload))
        }
    }, [matchCandidateFilter])

    const getPayload = (filter, page) => {
        let filterPayload = {
            "job_id": id,
            "page": page,
            "count": perPage,
            "external_candidates_data": false,
        };
        if (filter?.skills) {
            filterPayload.skills = filter?.skills
        }
        if (filter?.job_type_preference) {
            filterPayload.job_type_preference = filter?.job_type_preference
        }
        if (filter?.education) {
            filterPayload.education = filter?.education
        }
        if (filter?.location) {
            filterPayload.location = filter?.location
        }
        if (filter?.job_tracking_status) {
            filterPayload.job_tracking_status = filter?.job_tracking_status
        }
        if (filter?.min_experience) {
            filterPayload.min_experience = filter?.min_experience
        }
        if (filter?.max_experience) {
            filterPayload.max_experience = filter?.max_experience
        }
        return filterPayload
    }

    const handlePageChange = (pageNumber) => {
        let payload = getPayload(matchCandidateFilter, pageNumber);
        setCurrentPage(pageNumber);
        dispatch(getMatchCandidates(payload))
    };

    const showInterestClick = (ids) => {
        const payload = {
            "recruiter_id": localStorage.getItem("user_id"),
            "job_id": id,
            "candidate_ids": ids
        }
        dispatch(showInterestAPI(payload)).then((res) => {
            if (res?.data?.statusCode === 200) {
                toast.success(res?.data?.response?.message || "")
                let payload2 = getPayload(matchCandidateFilter, currentPage);
                dispatch(getMatchCandidates(payload2))
            }
        })
    }

    const setCheckedChange = (e, index) => {
        let a = [...match_data]
        a[index].checked = e;
        setMatchData(a)
        if (e) {
            let b = [...selectedData]
            b.push(match_data?.[index]?.candidate?.id);
            setSelectedData(b);
        } else {
            let b = [...selectedData]
            setSelectedData(b.filter(item => item !== match_data?.[index]?.candidate?.id));
        }
    }

    const setSelectAll = (e) => {
        if (e) {
            let a = [...match_data]
            a.map((item) => (item.job_tracking_status === 'Interest Declined' || item.job_tracking_status === null) && (item.checked = true));
            setMatchData(a)
            setChecked(true);
            let b = [];
            a?.map((item) => item?.checked === true && b.push(item?.candidate?.id));
            setSelectedData(b);
        } else {
            let a = [...match_data]
            a.map((item) => (item.job_tracking_status === 'Interest Declined' || item.job_tracking_status === null) && (item.checked = false));
            setMatchData(a)
            setSelectedData([]);
            setChecked(false);
        }
    }


    const onClickYes = () => {
        dispatch(updateInterestAPI(mainData)).then((res) => {
            setMainData(null);
            setModal(false);
            if (res?.data?.statusCode === 200) {
                toast.success(res?.data?.response?.message || "")
                let payload = getPayload(matchCandidateFilter, currentPage);
                dispatch(getMatchCandidates(payload))
            }
        })
    }

    const statusHandle = (status) => {
        let statusClass = ""
        let updateStatus = ""
        if (status === "in-progress" || status === null || status === "pending") {
            statusClass = "pending";
            updateStatus = "In progress";
        } else if (status === "Done" || status === "done") {
            statusClass = "completed";
            updateStatus = "Completed";
        }

        return [statusClass, updateStatus]
    }
    const setActiveTab = (name, index) => {
        let a = [...match_data]
        a[index].candidate.active_tab = name;
        setMatchData(a)
    }
    return (
        <div className="create-jobs-container">
            <InterviewConfirmModal
                value={option === 'Interview Selected' ? 'select' : 'reject'}
                show={modal}
                onHide={() => setModal(false)}
                onClickYes={onClickYes}
            />
            <div className="my-jobs-container" style={{ padding: "10px" }}>
                {loading && <Loader />}
                {match_data?.length !== 0 && <div className="d-flex justify-content-between mt-1">
                    <div className="">
                        <input className="mb-auto mt-3 ms-3 me-1" type="checkbox" checked={checked} onChange={(e) => setSelectAll(e.target.checked)} />SELECT ALL
                    </div>
                    <div>
                        <ButtonComponent
                            disabled={!selectedData?.length > 0}
                            className="cancel-request w-100"
                            name="SHOW INTEREST"
                            onClick={() => { showInterestClick(selectedData) }}
                        />

                    </div>
                </div>}
                {totalUploadData > 0 && <div className="matching-explanation mx-3 mt-4">
                    <p>We've successfully matched the top {getMatchCandidatesData?.pagination?.total_records || 0} candidates out of the {totalUploadData || 0} submitted profiles for your job position. Review the results to explore the most suitable talent.</p>
                </div>}
                <Row className="pb-3 px-3 match-height" style={{ marginBottom: "3rem" }}>
                    {match_data?.map((item, index) => {
                        return (

                            <Col key={index} md="12" sm='12' className="mt-4 cursor-pointer">
                                <div className="d-flex">
                                    {(item?.job_tracking_status === 'Interest Declined' || item?.job_tracking_status === null) ? <input className="mb-auto" type="checkbox" checked={item?.checked} onChange={(e) => setCheckedChange(e.target.checked, index)} /> : <div className="p-2"></div>}
                                    <div className="bg-white rounded-2 shadow-sm match-candidate h-100 w-100 ms-1 my-auto" >
                                        <div className="p-3 my-auto h-100 ">

                                            <div className="match-candidate-responsive justify-content-between">
                                                <div>
                                                    <div className="d-flex">
                                                        <div>
                                                            {item?.candidate?.profile_photo ? <img
                                                                alt=""
                                                                className="rounded-5 border border-1 my-2"
                                                                src={item?.candidate?.profile_photo || Avatar}
                                                                height="48"
                                                                width="48"
                                                            /> : dummyImage(item?.candidate?.first_name, item?.candidate?.last_name, "", "48px", "16px")}

                                                        </div>
                                                        <div className="d-flex flex-column mx-3 my-auto">
                                                            <div className="d-flex gap-3">
                                                                <span className="fs-20">{firstCap(item?.candidate?.first_name) + " " + firstCap(item?.candidate?.last_name)}</span>
                                                                <span className="designation my-auto">{`Active from past ${item?.candidate?.active_from || 0} Days`}</span>

                                                            </div>
                                                            <span className="designation">{firstCap(item?.candidate?.current_designation) || ""} {item?.candidate?.current_company_name ? `at ${item?.candidate?.current_company_name}` : ''}</span>
                                                        </div>
                                                    </div>

                                                    <div style={{ marginLeft: "64px" }}>
                                                        <div className="d-flex gap-1">
                                                            <div className="skill-tag">{item?.candidate?.experience_years || 0} years</div>
                                                            {item?.candidate?.location && <div className="skill-tag">{item?.candidate?.location || ""}</div>}
                                                            {item?.candidate?.job_type_preference && <div className="skill-tag">{item?.candidate?.job_type_preference || ""}</div>}
                                                        </div>
                                                        <div className="w-100 mt-3 d-flex">
                                                            <div style={{ width: "" }} className="own-select">
                                                                {item?.job_tracking_status === 'Interest Accepted' ? <div className="d-flex gap-1">
                                                                    <Button
                                                                        className="interview-btn btn-sm"
                                                                        variant="primary"
                                                                        onClick={() => navigate(`/match_candidate/candidate/${item?.candidate?.id}`)}
                                                                    >
                                                                        VIEW PROFILE
                                                                    </Button>
                                                                    {(item?.job_activity_status === null || item?.job_activity_status === "done") ? <>
                                                                        <Button
                                                                            disabled={item?.skills?.length > 0}
                                                                            className="interview-btn btn-sm"
                                                                            variant="primary"
                                                                            onClick={() => navigate(`/match_candidate/schedule/${item?.candidate?.id}/${id}`)}
                                                                        >
                                                                            SCHEDULE INTERVIEW
                                                                        </Button>
                                                                    </> : <></>}
                                                                </div> : item?.job_tracking_status === 'Interview Scheduled' ? <Button
                                                                    className="interview-btn btn-sm"
                                                                    variant="outline-primary"
                                                                    disabled
                                                                // onClick={onHide}
                                                                >
                                                                    Interview Scheduled
                                                                </Button> : item?.job_tracking_status === 'Interview Done' ? <Select
                                                                    className="React mt-1"
                                                                    classNamePrefix="select"
                                                                    placeholder='Selection..'
                                                                    options={[{ value: "Interview Selected", label: "Interview Selected" }, { value: "Interview Rejected", label: "Interview Rejected" }]}
                                                                    onChange={(e) => {
                                                                        setMainData({
                                                                            "recruiter_id": localStorage.getItem("user_id"),
                                                                            "job_id": id,
                                                                            "candidate_id": item?.candidate?.id,
                                                                            "status": e.value
                                                                        });
                                                                        setOption(e.value); setModal(true);
                                                                    }}
                                                                /> : item?.job_tracking_status === 'Interview Selected' ? <Button
                                                                    className="interview-btn btn-sm"
                                                                    variant="outline-primary"
                                                                    disabled
                                                                // onClick={onHide}
                                                                >
                                                                    Interview Selected
                                                                </Button> : item?.job_tracking_status === 'Interview Rejected' ? <Button
                                                                    className="interview-btn btn-sm"
                                                                    variant="outline-primary"
                                                                    disabled
                                                                // onClick={onHide}
                                                                >
                                                                    Interview Rejected
                                                                </Button> : item?.job_tracking_status === 'Interest Sent' ? <Button
                                                                    className="interview-btn btn-sm"
                                                                    variant="outline-primary"
                                                                    disabled
                                                                // onClick={onHide}
                                                                >
                                                                    REQUEST SENT
                                                                </Button> : item?.job_tracking_status === 'Interest Declined' ? <Button
                                                                    className="interview-btn btn-sm"
                                                                    variant="outline-primary"
                                                                    disabled
                                                                // onClick={onHide}
                                                                >
                                                                    Interest Declined
                                                                </Button> : <Button
                                                                    className="interview-btn btn-sm"
                                                                    variant="primary"
                                                                    onClick={() => showInterestClick([item?.candidate?.id])}
                                                                >
                                                                    SHOW INTEREST
                                                                </Button>}

                                                            </div>

                                                        </div>
                                                        {(item?.job_activity_status === "in-progress" || item?.job_activity_status === "pending" || item?.job_activity_status === "done") && <div className="d-flex gap-2">
                                                            <Button
                                                                className="interview-btn btn-sm"
                                                                variant="primary"
                                                                onClick={() => navigate(`/match_candidate/exam_activity/${item?.candidate?.id}/${id}`)}
                                                            >
                                                                USER ACTIVITY
                                                            </Button>
                                                            <div className="my-auto">
                                                                <div className={`interview-card-status ${statusHandle(item?.job_activity_status)?.[0]}`}>
                                                                    {statusHandle(item?.job_activity_status)?.[1]}
                                                                </div>
                                                            </div>
                                                        </div>}
                                                    </div>
                                                </div>
                                                <div className="d-flex flex-wrap gap-3 second-div justify-content-center align-items-center">
                                                    <div className="my-auto">
                                                        <CircleProgressWithRange rating={item?.candidate?.match_details?.education_match?.match_percentage || 0} outOf={10} displayOutOf={10} text='Education' color="#10b981" />
                                                    </div>
                                                    <div className="my-auto">
                                                        <CircleProgressWithRange rating={item?.candidate?.match_details?.experience_match?.match_percentage || 0} outOf={10} displayOutOf={10} text='Experience' color="#10b981" />
                                                    </div>
                                                    <div className="my-auto">
                                                        <CircleProgressWithRange rating={item?.candidate?.match_details?.location_match?.match_percentage || 0} outOf={10} displayOutOf={10} text='Location' color="#10b981" />
                                                    </div>
                                                    <div className="my-auto">
                                                        <CircleProgressWithRange rating={item?.candidate?.match_details?.skill_match?.match_percentage || 0} outOf={70} displayOutOf={100} text='Skill' color="#10b981" />
                                                    </div>
                                                    <div className="my-auto">
                                                        <div className="overall-score">
                                                            <div className="overall-score-value">{Math.trunc(Number(item?.relevance_score)) || 0}</div>
                                                            <div className="overall-score-label">Relevance Score</div>
                                                        </div>
                                                        {/* <CircleProgressWithRange rating={item?.relevance_score || 0} outOf={100} displayOutOf={100} text='Relevance Score' color="#13c72c" /> */}
                                                    </div>
                                                </div>
                                            </div>
                                            <hr />
                                            {item?.candidate?.skills?.length > 0 && <div className="mt-2">
                                                <span className="designation-head">Skills</span>
                                                <div className="skills-container">
                                                    {item?.candidate?.skills?.map((skill, i) => i < 7 && <div key={i} className="skill-tag">{skill?.name}</div>)}
                                                </div>
                                            </div>}
                                            {item?.candidate?.match_details?.education_match?.candidate_degrees?.length > 0 && <div className="mt-2">
                                                <span className="designation-head">Education</span>
                                                <div className="skills-container">
                                                    {item?.candidate?.match_details?.education_match?.candidate_degrees?.map((e, i) => <div key={i} className="skill-tag">{e}</div>)}
                                                </div>
                                            </div>}
                                            {item?.candidate?.activities?.length > 0 && <div className="mt-3">
                                                <span className="designation-head">Activity</span>

                                                {item?.candidate?.tabs?.length > 0 && <>
                                                    <Nav tabs className="mb-4">
                                                        {item?.candidate?.tabs?.map((navTab, iN) => <>
                                                            <NavItem>
                                                                <NavLink
                                                                    className={item?.candidate?.active_tab === navTab?.active ? 'active' : ''}
                                                                    onClick={() => { setActiveTab(navTab?.active, index) }}
                                                                    style={{
                                                                        cursor: 'pointer',
                                                                        color: item?.candidate?.active_tab === navTab?.active ? '#4338ca' : '#4b5563',
                                                                        backgroundColor: item?.candidate?.active_tab === navTab?.active ? '#e0e7ff' : 'transparent'
                                                                    }}
                                                                >
                                                                    {navTab?.name}
                                                                </NavLink>
                                                            </NavItem>
                                                        </>)}
                                                    </Nav>
                                                </>}
                                                <div className="border rounded">
                                                    <Table responsive striped>
                                                        <thead>
                                                            <tr>
                                                                <th className="text-secondary">Activity</th>
                                                                <th className="text-secondary">Score</th>
                                                                <th className="text-secondary">Date</th>
                                                                <th className="text-secondary">Status</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {
                                                                item?.candidate?.activities.map((activity) => (
                                                                    activity.details?.map((data, i1) => (
                                                                        item?.candidate?.active_tab === activity?.activity_type && <tr key={i1}>
                                                                            {console.log("----ss-------", activity)
                                                                            }
                                                                            <td>
                                                                                <div className="d-flex align-items-center">
                                                                                    <div className="d-flex align-items-center justify-content-center bg-light rounded-circle" style={{ width: "40px", height: "40px" }}>
                                                                                        <img
                                                                                            src={data.icon}
                                                                                            alt="arrow"
                                                                                            height={20}
                                                                                        />

                                                                                    </div>
                                                                                    <div className="ms-3">
                                                                                        <div className="fw-medium">{data?.name}</div>
                                                                                        <div className="text-muted text-capitalize small">{data.type}</div>
                                                                                    </div>
                                                                                </div>
                                                                            </td>
                                                                            <td>
                                                                                <div className="fw-medium">{data.score}</div>
                                                                            </td>
                                                                            <td>
                                                                                <div className="text-muted small">{data.date}</div>
                                                                            </td>
                                                                            <td onClick={() => navigate(activity?.activity_type === "tests" ? `/match_candidate/exam_activity/test/${data?.id}` : activity?.activity_type === "interviews" ? `/match_candidate/exam_activity/interview/${data?.id}` : activity?.activity_type === "projects" ? `/match_candidate/exam_activity/project/${data?.id}` : activity?.activity_type === "assignments" ? `/match_candidate/exam_activity/assignment/${data?.id}` : '')}>
                                                                                <Badge
                                                                                    color={
                                                                                        data.status === 'Completed'
                                                                                            ? 'success'
                                                                                            : data.status === 'In Progress'
                                                                                                ? 'warning'
                                                                                                : 'secondary'
                                                                                    }
                                                                                    pill
                                                                                >
                                                                                    {data.status}
                                                                                </Badge>
                                                                            </td>
                                                                        </tr>
                                                                    ))
                                                                ))
                                                            }
                                                        </tbody>
                                                    </Table>
                                                </div>
                                            </div>}
                                        </div>
                                    </div>

                                </div>
                            </Col>
                        );
                    })}

                    {match_data?.length === 0 && <div style={{ marginTop: "80px" }} className="d-flex flex-column justify-content-center align-items-center">
                        <img alt="" src={NoFeedback} height={230} />
                        <h6 className="my-4 no-feedback-text">Matching candidates not found!</h6>

                    </div>}
                </Row>


                <div>
                    <CustomPagination
                        totalCount={getMatchCandidatesData?.pagination?.total_records || 0}
                        pageNumber={currentPage}
                        perPage={perPage}
                        handlePageChange={handlePageChange}
                    />

                </div>
            </div>
        </div>
    );
}
