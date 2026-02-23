import moment from 'moment';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { ActivityCard, Loader } from '../../../components';
import { getAssignmentDetails, getAssignmentInstance } from '../../../services/slices/assignmentSlice';
import { getMatchCandidatesJobActivityAPI } from '../../../services/slices/jobSlice';
import { getProjectDetails, getProjectInstance, setProjectInstanceId } from '../../../services/slices/projectSlice';
import { scheduleInterviewAPI } from '../../../services/slices/sessionSlice';
const { v4: uuidv4 } = require("uuid");

const CandidateJobActivity = () => {

    const { id, job_id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { getMatchCandidatesJobActivityData, loading } = useSelector((state) => state.job);
    const [isLoading, setLoading] = useState(false);

    useEffect(() => {
        dispatch(getMatchCandidatesJobActivityAPI({ id: id, job_id: job_id }));
    }, [])

    const handleTest = (id, instance_id, status) => {
        if (status === 'pending') {
            navigate("/test/test_instructions/" + id + "/" + instance_id);
        } else if (status === 'Processing') {
            toast.info("We are evaluating your test!")
        } else if (status === 'done') {
            navigate("/attempted_test/results/" + instance_id);
        }
    };

    const handleProject = (id, instance_id, status) => {
        setLoading(true);
        if (status === "pending" || status === "Assign") {
            dispatch(getProjectDetails(id)).then((res) => {
                dispatch(setProjectInstanceId(instance_id)).then((res) => {
                    if (id && instance_id) {
                        navigate(`/my_projects/view_project/${id}/${instance_id}`);
                    } else {
                        toast.error("Project id or instance id missing!")
                    }
                })
            });
        } else if (status === 'Ongoing') {
            dispatch(getProjectInstance(instance_id)).then((res) => {
                if (id && instance_id) {
                    navigate(`/my_projects/view_project/submit/${id}/${instance_id}`);
                } else {
                    toast.error("Project id or instance id missing!")
                }
            });
        } else if (status === 'Done') {
            if (id && instance_id) {
                navigate(`/my_projects/past_submitted_project/${instance_id}`);
            } else {
                toast.error("Project id or instance id missing!")
            }
        }
    };
    const handleAssignment = (id, instance_id, status) => {
        setLoading(true);
        if (status === "pending" || status === "Assign") {
            dispatch(getAssignmentDetails(id)).then((res) => {
                if (id && instance_id) {
                    navigate(`/my_assignments/view_assignment/${id}/${instance_id}`);
                } else {
                    toast.error("Assignment id or instance id missing!")
                }
            });
        } else if (status === 'Ongoing') {
            dispatch(getAssignmentInstance(instance_id)).then((res) => {
                if (id && instance_id) {
                    navigate(`/my_assignments/view_assignment/submit/${id}/${instance_id}`);
                } else {
                    toast.error("Assignment id or instance id missing!")
                }
            });
        } else if (status === 'Done') {
            if (instance_id) {
                navigate(`/my_assignments/past_submitted_assignment/${instance_id}`);
            } else {
                toast.error("Assignment id or instance id missing!")
            }
        }
    };

    const handleInterview = (id, name, type, skill) => {
        const meeting_id = uuidv4();
        let payload = {};
        payload.subject = name;
        payload.description = name;
        payload.skills_and_level = skill ? JSON.parse(skill) : [];
        payload.requested_time_slots = {
            "slot1": moment().format("hh:mm a") + " - " + moment().add(30, 'minutes').format("hh:mm a")
        };
        payload.job_id = Number(job_id);
        payload.meeting_id = meeting_id;
        payload.interview_date = moment().format('YYYY-MM-DDTHH:mm:ss');
        payload.interviewer_id = id;
        payload.interview_type = type;
        dispatch(
            scheduleInterviewAPI({ path: "/interview-requests", data: payload })
        ).then((res) => {
            console.log("----res-------", res);

            if (res?.data?.statusCode === 200) {
                if (type === "ai_interview") {
                    navigate('/interview/start-ai/' + res?.data?.response?.instance_id)
                } else {
                    navigate('/interview/overview');
                }
                // setModalShow(false);
                // setModalSuccessShow(true);
            } else {
                res?.data?.response && toast.error(res?.data?.response);
                res?.data?.error && toast.error(res?.data?.error);
            }
        });
    }

    const redirectInterview = (id, interview_type, status) => {
        if (interview_type === "ai_interview") {
            if (status === 'done') {
                navigate(`/interview/past/details/${id}`)
            } else if (status === 'accept') {
                navigate(`/interview/start-ai/${id}`);
            } else {
                navigate(`/interview/overview`);
            }
        } else if (interview_type === "normal") {
            if (status === 'done') {
                navigate(`/interview/past/details/${id}`)
            } else if (status === 'accept') {
                navigate(`/interview/start/${id}`);
            } else {
                navigate(`/interview/overview`);
            }
        } else if (interview_type === "resume_evaluation") {
            if (status === 'done') {
                navigate(`/interview/past/details/${id}`)
            } else if (status === 'accept') {
                navigate(`/resume_interview/instruction/${id}`);
            } else {
                navigate(`/interview/overview`);
            }

        }
    }

    return (
        <div>
            {isLoading && <Loader />}
            {loading && <Loader />}
            <div className="pt-3 pb-3 px-3 d-flex justify-content-between">
                <h4 className="header-2">Job Activity</h4>
            </div>
            <div className="low-hr" />

            <div className='mt-3 mx-3'>
                {getMatchCandidatesJobActivityData?.tests?.map((item, index) => <>
                    <ActivityCard
                        title={item?.test_name}
                        subTitle={`Test`}
                        subText={moment(item?.updated_at).format("DD MMM YYYY")}
                        coins={item?.tokens_required ? item?.tokens_required : 0}
                        status={item?.status === "pending" ? "test_accept" : item?.status}
                        btnDisabled={item?.access_status === false}
                        passing_status={item?.passing_status}
                        btn1={item?.status === "pending" ? "Start Test" : "View Feedback"}
                        onClickBtn1={() => handleTest(item?.activity_id, item?.instance_id, item?.status)}
                    />
                </>)}
                {getMatchCandidatesJobActivityData?.projects?.map((item, index) => <>
                    <ActivityCard
                        title={item?.project_name}
                        subTitle={`Project`}
                        subText={moment(item?.assign_date).format("DD MMM YYYY")}
                        coins={item?.tokens_required ? item?.tokens_required : 0}
                        status={item?.status}
                        btnDisabled={item?.access_status === false}
                        passing_status={item?.previous_activity_passing_status}
                        btn1={(item?.status === "pending" || item?.status === "Ongoing" || item?.status === "Assign") ? "START PROJECT" : "VIEW FEEDBACK"}
                        onClickBtn1={() => handleProject(item?.activity_id, item?.instance_id, item?.status)}
                    />
                </>)}
                {getMatchCandidatesJobActivityData?.assignments?.map((item, index) => <>
                    <ActivityCard
                        title={item?.assignment_name}
                        subTitle={`Assignment`}
                        subText={moment(item?.assign_date).format("DD MMM YYYY")}
                        coins={item?.tokens_required ? item?.tokens_required : 0}
                        status={item?.status}
                        btnDisabled={item?.access_status === false}
                        passing_status={item?.previous_activity_passing_status}
                        btn1={(item?.status === "pending" || item?.status === "Ongoing" || item?.status === "Assign") ? "START ASSIGNMENT" : "VIEW FEEDBACK"}
                        onClickBtn1={() => handleAssignment(item?.activity_id, item?.instance_id, item?.status)}
                    />
                </>)}
                {getMatchCandidatesJobActivityData?.interviews?.map((item, index) => <>
                    <ActivityCard
                        title={item?.interview_name}
                        subTitle={item?.interview_type === "ai_interview" ? "AI Interview" : "Human Interview"}
                        subText={moment(item?.assign_date).format("DD MMM YYYY")}
                        coins={item?.tokens_required ? item?.tokens_required : 0}
                        status={item?.status}
                        btnDisabled={item?.access_status === false}
                        passing_status={item?.previous_activity_passing_status}
                        btn1={(item?.status === "pending" || item?.status === "Ongoing" || item?.status === "Assign" || item?.status === "accept" || !item?.status) ? "START INTERVIEW" : "VIEW FEEDBACK"}
                        onClickBtn1={() => item?.instance_id ? redirectInterview(item?.instance_id, item?.interview_type, item?.status) : handleInterview(item?.activity_id, item?.interview_name, item?.interview_type, item?.skills_and_level)}
                    />
                </>)}
            </div>
        </div>
    )
}

export default CandidateJobActivity