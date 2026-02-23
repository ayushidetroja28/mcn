import moment from 'moment';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { ActivityCard } from '../../components';
import { getAssignmentDetails, getAssignmentInstance } from '../../services/slices/assignmentSlice';
import { getCertificateActivityAPI } from '../../services/slices/certificationSlice';
import { getProjectDetails, getProjectInstance, setProjectInstanceId } from '../../services/slices/projectSlice';

const ActivityCertificate = () => {

    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { getCertificateActivityData } = useSelector((state) => state.certification);
    const [isLoading, setLoading] = useState(false);
    useEffect(() => {
        dispatch(getCertificateActivityAPI({ id: id }));
    }, [])

    const handleTest = (id, instance_id, status) => {
        if (status === 'pending') {
            navigate("/test/test_instructions/" + id + "/" + instance_id);
        } else if (status === 'Processing') {
            toast.info("We are evaluating your test!")
            // navigate("/attempted_test")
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
    const handleInterview = (instance_id, interview_type, status) => {
        if (interview_type === "ai_interview") {
            if (status === 'done') {
                navigate(`/interview/past/details/${instance_id}`)
            } else if (status === 'accept') {
                navigate(`/interview/start-ai/${instance_id}`);
            } else {
                navigate(`/interview/overview`);
            }
        } else if (interview_type === "normal") {
            if (status === 'done') {
                navigate(`/interview/past/details/${instance_id}`)
            } else if (status === 'accept') {
                navigate(`/interview/start/${instance_id}`);
            } else {
                navigate(`/interview/overview`);
            }
        }
    };
    return (
        <div>
            <div className="pt-5 pb-3 px-3 d-flex justify-content-between">
                <h4 className="header-2">Activity</h4>
            </div>
            <div className="low-hr" />

            <div className='mt-3'>
                {getCertificateActivityData?.activities?.map((item, index) => (item?.activity_type === "interview" && item?.data?.interview_type === "ai_interview") ? <>
                    <ActivityCard
                        title={item?.data?.name}
                        subTitle={`AI Interviewer`}
                        subText={moment(item?.data?.interview_date).format("DD MMM YYYY")}
                        coins={item?.data?.token ? item?.data?.token : 0}
                        status={item?.data?.activity_status}
                        btn1={item?.data?.activity_status === "accept" ? "START INTERVIEW" : "VIEW FEEDBACK"}
                        onClickBtn1={() => handleInterview(item?.instance_id, "ai_interview", item?.data?.activity_status)}
                    />
                </> : (item?.activity_type === "interview" && item?.data?.interview_type === "normal") ? <>
                    <ActivityCard
                        title={item?.data?.name}
                        subTitle={`Human Interview`}
                        subText={
                            moment(item?.data?.interview_date).format("DD MMM YYYY") +
                            (item?.data?.interview_time
                                ? " at " + item?.data?.interview_time
                                : "")
                        }
                        coins={item?.data?.token ? item?.data?.token : 0}
                        status={item?.data?.activity_status}
                        btn1={item?.data?.activity_status === "pending" ? "RESCHEDULE" : item?.data?.activity_status === "accept" ? "START INTERVIEW" : "VIEW FEEDBACK"}
                        onClickBtn1={() => item?.data?.activity_status === "pending" ? navigate(`/interview/schedule?id=${item?.instance_id}`) : handleInterview(item?.instance_id, "normal", item?.data?.activity_status)}
                    />
                </> : item?.activity_type === "test" ? <>
                    <ActivityCard
                        title={item?.data?.name}
                        subTitle={`Test`}
                        subText={moment(item?.updated_at).format("DD MMM YYYY")}
                        coins={item?.data?.token ? item?.data?.token : 0}
                        status={item?.data?.activity_status === "pending" ? "test_accept" : item?.data?.activity_status}
                        btn1={item?.data?.activity_status === "pending" ? "Start Test" : "View Feedback"}
                        onClickBtn1={() => handleTest(item?.activity_id, item?.instance_id, item?.data?.activity_status)}
                    />
                </> : item?.activity_type === "project" ? <>
                    <ActivityCard
                        title={item?.data?.name}
                        subTitle={`Project`}
                        subText={moment(item?.updated_at).format("DD MMM YYYY")}
                        coins={item?.data?.token ? item?.data?.token : 0}
                        status={item?.data?.activity_status === "pending" ? "test_accept" : item?.data?.activity_status}
                        btn1={(item?.data?.activity_status === "pending" || item?.data?.activity_status === "Ongoing" || item?.data?.activity_status === "Assign") ? "START PROJECT" : "VIEW FEEDBACK"}
                        onClickBtn1={() => handleProject(item?.activity_id, item?.instance_id, item?.data?.activity_status)}
                    />
                </> : item?.activity_type === "assignment" ? <>
                    <ActivityCard
                        title={item?.data?.name}
                        subTitle={`Assignment`}
                        subText={moment(item?.updated_at).format("DD MMM YYYY")}
                        coins={item?.data?.token ? item?.data?.token : 0}
                        status={item?.data?.activity_status === "pending" ? "test_accept" : item?.data?.activity_status}
                        btn1={(item?.data?.activity_status === "pending" || item?.data?.activity_status === "Ongoing" || item?.data?.activity_status === "Assign") ? "START ASSIGNMENT" : "VIEW FEEDBACK"}
                        onClickBtn1={() => handleAssignment(item?.activity_id, item?.instance_id, item?.data?.activity_status)}
                    />
                </> : <></>)}
            </div>
        </div>
    )
}

export default ActivityCertificate