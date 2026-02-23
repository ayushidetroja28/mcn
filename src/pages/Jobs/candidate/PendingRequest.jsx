import React, { useEffect, useState } from 'react'
import { Badge, Button } from 'reactstrap';
import { ButtonComponent, Loader } from '../../../components';
import ScheduleConfirmModal from './Modal/ScheduleConfirmModal';
import { useDispatch } from 'react-redux';
import { getJobRequestAPI, showInterestAPI, updateInterestAPI } from '../../../services/slices/jobSlice';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import './pendingRequest.scss';
import { firstCap } from '../../../utils/utils';
import * as Icon from "react-feather";
import JobRequestWizard from './JobRequestWizard';

const PendingRequest = () => {
    const [modal, setModal] = useState(false);
    const [data, setData] = useState({ title: "", description: "" })
    const [mainData, setMainData] = useState(null);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(getJobRequestAPI());
    }, [])

    const { getJobRequestData, loading } = useSelector((store) => store.job)
    const onClickYes = () => {
        setModal(false);
        dispatch(updateInterestAPI(mainData)).then((res) => {
            setMainData(null);
            if (res?.data?.statusCode === 200) {
                toast.success(res?.data?.response?.message || "")
                dispatch(getJobRequestAPI());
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

    console.log("-------getJobRequestData--------", getJobRequestData);

    return (
        <div className='py-2'>
            {loading && <Loader />}
            <ScheduleConfirmModal
                title={data?.title}
                description={data?.description}
                show={modal}
                onHide={() => setModal(false)}
                onClickYes={onClickYes}
            />

            <div>{(getJobRequestData || [])?.map((item) => <div className="pb-1 px-3">
                <div className="bg-white rounded-3 shadow-sm match-candidate h-100  my-auto mt-3" >
                    <div style={{ borderRadius: "10px 10px 0px 0px" }} className='p-3 bg-primary d-flex justify-content-between'>
                        <div className="fs-16 text-white">{item?.job_details?.job_title} Opportunity</div>
                        {(item?.job_tracking?.status === "Interest Accepted" || item?.job_tracking?.status === "Interview Scheduled" || item?.job_tracking?.status === "Interview Done" || item?.job_tracking?.status === "Interview Selected" || item?.job_tracking?.status === "Interview Rejected") && ((item?.job_tracking?.job_activity_status === "in-progress" || item?.job_tracking?.job_activity_status === "pending" || item?.job_tracking?.job_activity_status === "done") && <div className='d-flex flex-column'>
                            <div className='d-flex justify-content-end align-items-end me-1'>
                                <div className={`job-card-status ${statusHandle(item?.job_tracking?.job_activity_status)?.[0]}`}>
                                    {statusHandle(item?.job_tracking?.job_activity_status)?.[1]}
                                </div>
                            </div>
                        </div>)}
                    </div>

                    <div className='p-4 d-flex flex-column '>
                        <div className='p-3' style={{ backgroundColor: "#e7f8f2", borderLeft: "3px solid #10b981" }}>
                            <span style={{ fontSize: "13px" }}><strong>Congrulations!</strong> A company has shown interest in your profile. They believe your skills and experience match their requirements.</span>
                        </div>
                        <div className='d-flex justify-content-between mt-4'>
                            <div className='d-flex flex-column w-50'>
                                <div className='d-flex gap-2'>
                                    <div className='mb-auto'>
                                        <div className='rounded rounded-1 px-3 py-2 fs-16 text-primary' style={{ backgroundColor: "#f3f4f6" }}>
                                            {item?.job_details?.company ? (String(firstCap(item?.job_details?.company)).charAt(0)) : "T"}
                                        </div>
                                    </div>
                                    <div className='d-flex flex-column'>
                                        <div className="fs-16">{item?.job_details?.job_title}</div>
                                        <span className="designation">{firstCap(item?.job_details?.company)}</span>
                                        <div className="skills-container">
                                            {item?.job_details?.location?.map((item, i) => <div key={i} className="skill-tag">{item}</div>)}
                                            <div className="skill-tag">{item?.job_details?.max_experience || 0} years</div>
                                            <div className="skill-tag">{item?.job_details?.job_type || ""}</div>
                                        </div>
                                    </div>

                                </div>
                            </div>

                            <div className='w-50 d-flex justify-content-end align-items-end'>
                                <div className='rounded rounded-2 p-3 w-100' style={{ backgroundColor: "#f3f4f6" }}>
                                    <div className='fw-bold text-secondary'>Job Deatils </div>
                                    <div className='mt-2 d-flex justify-content-between'>
                                        <div className='text-secondary'>Location:</div>
                                        <div>{item?.job_details?.location?.map((item, i) => <span key={i} className="me-1 fw-bold text-secondary">{item},</span>)}</div>
                                    </div>
                                    <div className='mt-2 d-flex justify-content-between'>
                                        <div className='text-secondary'>Experience:</div>
                                        <span className="me-1 fw-bold text-secondary">{item?.job_details?.max_experience || 0} years
                                        </span>
                                    </div>
                                    <div className='mt-2 d-flex justify-content-between'>
                                        <div className='text-secondary'>Work Mode:</div>
                                        <span className="me-1 fw-bold text-secondary">{item?.job_details?.job_type || ""}
                                        </span>
                                    </div>
                                    <div className='mt-2 d-flex justify-content-between'>
                                        <div className='text-secondary'>Status:</div>
                                        {<>
                                            {item?.job_tracking?.status === 'Interest Sent' ? <>
                                                <Badge pill color='warning' className='my-auto'> REQUEST NOT ACCEPTED</Badge>
                                            </> : item?.job_tracking?.status === 'Interest Accepted' ?
                                                <div className="w-100 d-flex justify-content-end align-items-end">
                                                    <Badge pill color='success' className='my-auto'> REQUEST ACCEPTED</Badge>
                                                </div>
                                                :
                                                item?.job_tracking?.status === 'Interest Declined' ?
                                                    <div className="w-100 d-flex justify-content-end align-items-end">
                                                        <Badge pill color='success'> REQUEST REJECTED</Badge>
                                                    </div>
                                                    :
                                                    item?.job_tracking?.status === 'Interview Scheduled' ?
                                                        <div className="w-100 d-flex justify-content-end align-items-end">
                                                            <Badge pill color='success'>Interview Scheduled</Badge>
                                                        </div> :
                                                        item?.job_tracking?.status === 'Interview Done' ?
                                                            <div className="w-100 d-flex justify-content-end align-items-end">
                                                                <Badge pill color='success'>Interview Done</Badge>
                                                            </div> :
                                                            item?.job_tracking?.status === 'Interview Selected' ?
                                                                <div className="w-100 d-flex justify-content-end align-items-end">
                                                                    <Badge pill color='success'> Interview Selected</Badge>
                                                                </div> :
                                                                <div className="w-100 d-flex justify-content-end align-items-end">
                                                                    <Badge pill color='danger'>Interview Rejected</Badge>
                                                                </div>
                                            }
                                        </>}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-4">
                            <span className="designation-head">Required skills</span>
                            <div className="skills-container">
                                {item?.job_details?.skill?.map((skill, i) => <div key={i} className="skill-tag">{skill?.name}</div>)}
                            </div>
                        </div>

                        <hr />

                        <div className='mt-2 d-flex gap-2'>
                            <Icon.Info className="ficon my-auto text-primary" size={20} />
                            <div className='fs-14'>Next Steps in Your Interview Process </div>
                        </div>

                        <div style={{ fontSize: "14px" }} className='mt-1'>
                            Congratulations on receiving interest from this company! Your profile has been matched with their requirements. Here's what happens next:
                        </div>

                        <div className='mt-5'>
                            <JobRequestWizard />
                        </div>

                        <div className='mt-4'>
                            {item?.job_tracking?.status === 'Interest Sent' && <>
                                <div className="d-flex justify-content-start align-items-start">
                                    <div className='d-flex gap-2'>
                                        <ButtonComponent
                                            btnWidth='150px'
                                            className="cancel-request "
                                            name="ACCEPT REQUEST"
                                            onClick={() => {
                                                setMainData({
                                                    "recruiter_id": item?.job_tracking?.recruiter_id,
                                                    "job_id": item?.job_tracking?.job_id,
                                                    "candidate_id": localStorage.getItem("user_id"),
                                                    "status": "Interest Accepted"
                                                }); setData({ title: "Confirmation", description: "accept the" }); setModal(true)
                                            }}
                                        />
                                        <ButtonComponent
                                            className="cancel-request "
                                            name="REJECT REQUEST"
                                            onClick={() => {
                                                setMainData({
                                                    "recruiter_id": item?.job_tracking?.recruiter_id,
                                                    "job_id": item?.job_tracking?.job_id,
                                                    "candidate_id": localStorage.getItem("user_id"),
                                                    "status": "Interest Declined"
                                                }); setData({ title: "Confirmation", description: "reject the" }); setModal(true)
                                            }}
                                        />
                                    </div>
                                </div>
                            </>}

                            {(item?.job_tracking?.status === "Interest Accepted" || item?.job_tracking?.status === "Interview Scheduled" || item?.job_tracking?.status === "Interview Done" || item?.job_tracking?.status === "Interview Selected" || item?.job_tracking?.status === "Interview Rejected") && ((item?.job_tracking?.job_activity_status === "in-progress" || item?.job_tracking?.job_activity_status === "pending" || item?.job_tracking?.job_activity_status === "done") && <div className='d-flex flex-column'>
                                <div className="d-flex justify-content-start align-items-start">
                                    <ButtonComponent
                                        className="cancel-request "
                                        name="View Job Activity"
                                        onClick={() => navigate(`/jobs_pending_request/${localStorage.getItem("user_id")}/${item?.job_tracking?.job_id}`)}
                                    />
                                </div>
                            </div>)}
                        </div>
                    </div>


                </div>

            </div>)}

            </div>

        </div>
    )
}

export default PendingRequest