import moment from 'moment';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { ActivityCard, Loader } from '../../../components';
import { getMatchCandidatesJobActivityAPI } from '../../../services/slices/jobSlice';

const MatchCandidateActivity = () => {

    const { id, job_id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { getMatchCandidatesJobActivityData, loading } = useSelector((state) => state.job);
    const [isLoading, setLoading] = useState(false);

    useEffect(() => {
        dispatch(getMatchCandidatesJobActivityAPI({ id: id, job_id: job_id }));
    }, [])

    const handleTest = (id, instance_id, status) => {
        if (status === 'done') {
            navigate("/match_candidate/exam_activity/test/" + instance_id);
        }
    };
    const handleInterview = (instance_id, status) => {
        if (status === 'done') {
            navigate("/match_candidate/exam_activity/interview/" + instance_id);
        }
    };

    const handleProject = (id, instance_id, status) => {
        if (status === 'Done') {
            if (instance_id) {
                navigate(`/match_candidate/exam_activity/project/${instance_id}`);
            } else {
                toast.error("Project id or instance id missing!")
            }
        }
    };
    const handleAssignment = (id, instance_id, status) => {
        if (status === 'Done') {
            if (instance_id) {
                navigate(`/match_candidate/exam_activity/assignment/${instance_id}`);
            } else {
                toast.error("Assignment id or instance id missing!")
            }
        }
    };

    return (
        <div>
            {isLoading && <Loader />}
            {loading && <Loader />}

            <div className='mt-3 mx-3'>
                {getMatchCandidatesJobActivityData?.tests?.map((item, index) => <>
                    <ActivityCard
                        title={item?.test_name}
                        subTitle={`Test`}
                        subText={moment(item?.updated_at).format("DD MMM YYYY")}
                        coins={item?.tokens_required ? item?.tokens_required : 0}
                        status={item?.status === "pending" ? "test_accept" : item?.status}
                        btn1={item?.status === "done" ? "View Feedback" : ""}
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
                        btn1={item?.status === "Done" ? "VIEW FEEDBACK" : ""}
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
                        btn1={item?.status === "Done" ? "VIEW FEEDBACK" : ""}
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
                        btn1={item?.status === "done" ? "VIEW FEEDBACK" : ""}
                        onClickBtn1={() => handleInterview(item?.activity_id, item?.instance_id, item?.status)}
                    />
                </>)}
            </div>
        </div>
    )
}

export default MatchCandidateActivity