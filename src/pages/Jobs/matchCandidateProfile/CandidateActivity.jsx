import moment from 'moment';
import React, { useState } from 'react';
import { Card } from 'react-bootstrap';
import * as Icon from "react-feather";
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Breadcrumb, BreadcrumbItem } from "reactstrap";
import { COMPLETED_ACTIVITY, OVERALL_STATUS, TOTAL_ACTIVITY, TOTAL_TIMELINE } from '../../../assets';
import { Loader } from '../../../components';
import CustomTableWithPage from '../../../components/Table/CustomTableWithPage';
import { getAssignmentDetails, getAssignmentInstance } from '../../../services/slices/assignmentSlice';
import { getProjectDetails, getProjectInstance, setProjectInstanceId } from '../../../services/slices/projectSlice';
import { firstCap, toLowerCase } from '../../../utils/utils';


const CandidateActivity = () => {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("");
    const [active, setActive] = useState(0);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const cep_activities = [
        {
            "id": "39a3b66f-5cd2-46bc-84b6-fd1f83dd2e2e",
            "activityId": 106,
            "instanceId": 1536,
            "name": "Complete Python from Scratch: Start your career in Python 3+",
            "status": "Ongoing",
            "resourceStatus": "ongoing",
            "type": "trainings",
            "startDate": "2024-09-27T05:49:45.046454",
            "endDate": "2024-09-29T08:25:45.046454",
            "actualStartDate": "2025-01-14T05:41:22.957485",
            "actualEndDate": null
        },
        {
            "id": "e730e85a-fc2c-4218-bbbf-c2e393c00c8b",
            "activityId": 113,
            "instanceId": 1537,
            "name": "Introduction to AI & ML",
            "status": "Missed",
            "resourceStatus": "pending",
            "type": "trainings",
            "startDate": "2024-09-29T08:25:45.046454",
            "endDate": "2024-09-29T09:25:45.046454",
            "actualStartDate": null,
            "actualEndDate": null
        },
        {
            "id": "de505bd7-ed62-4a36-bb08-74d2a819d24f",
            "activityId": 58,
            "instanceId": 334,
            "name": "Building a Simple Chatbot",
            "status": "Missed",
            "resourceStatus": "pending",
            "type": "assignments",
            "startDate": "2024-09-29T09:25:45.046454",
            "endDate": "2024-09-29T12:25:45.046454",
            "actualStartDate": null,
            "actualEndDate": null
        },
        {
            "id": "19212f39-4b70-4229-84a4-1e4a29daf4cb",
            "activityId": 58,
            "instanceId": 2582,
            "name": "Generative AI Test",
            "status": "Missed",
            "resourceStatus": "pending",
            "type": "tests",
            "startDate": "2024-09-29T13:25:45.046454",
            "endDate": "2024-09-29T14:25:45.046454",
            "actualStartDate": null,
            "actualEndDate": null
        },
        {
            "id": "18a85606-4d65-4e3f-8a39-183060c76233",
            "activityId": 108,
            "instanceId": 1335,
            "name": "Basic AI Chatbot",
            "status": "Completed",
            "resourceStatus": "Done",
            "type": "projects",
            "startDate": "2024-09-29T15:25:45.046454",
            "endDate": "2024-09-30T17:25:45.046454",
            "actualStartDate": "2024-12-02T09:45:20.800405",
            "actualEndDate": "2025-01-09T12:36:40.498127"
        },
        {
            "id": "4bf09902-5b9d-4451-b52e-7d970e663ad8",
            "activityId": 149,
            "instanceId": 902,
            "name": "Interview for Core Python, Generative AI, Machine learning",
            "status": "Completed",
            "resourceStatus": "done",
            "type": "interviews",
            "startDate": "2024-09-30T18:25:45.046454",
            "endDate": "2024-09-30T19:25:45.046454",
            "actualStartDate": "2024-11-20T09:55:54.185544",
            "actualEndDate": "2024-11-20T09:55:54.185544"
        },
        {
            "id": "14f2a66e-9375-4965-9e1e-b727bc3f3941",
            "activityId": 158,
            "instanceId": 144,
            "name": "Coaching for Generative AI, Machine learning, Core Python, MLOPS, Artificial Intelligence",
            "status": "Missed",
            "resourceStatus": "pending",
            "type": "coaching_sessions",
            "startDate": "2024-09-30T20:25:45.046454",
            "endDate": "2024-09-30T21:25:45.046454",
            "actualStartDate": null,
            "actualEndDate": null
        },
        {
            "id": "f7f9faf1-d55c-4d60-a3a8-45a5366c7a44",
            "activityId": 154,
            "instanceId": 271,
            "name": "Mentoring for Machine learning, Core Python, Generative AI, Artificial Intelligence, MLOPS",
            "status": "Missed",
            "resourceStatus": "pending",
            "type": "mentoring_sessions",
            "startDate": "2024-09-30T22:25:45.046454",
            "endDate": "2024-09-30T23:25:45.046454",
            "actualStartDate": null,
            "actualEndDate": null
        },
        {
            "id": "a7f8611d-2af2-4fc8-91f9-6c39f510083f",
            "activityId": 111,
            "instanceId": 1538,
            "name": "Practical Implementation of AI for Developers",
            "status": "Missed",
            "resourceStatus": "pending",
            "type": "trainings",
            "startDate": "2024-09-30T23:25:45.046454",
            "endDate": "2024-10-01T00:25:45.046454",
            "actualStartDate": null,
            "actualEndDate": null
        },
        {
            "id": "cf38aa6d-b89f-412c-8d9a-bed0ad04e15a",
            "activityId": 109,
            "instanceId": 1539,
            "name": "Architecting AI & ML applications",
            "status": "Missed",
            "resourceStatus": "pending",
            "type": "trainings",
            "startDate": "2024-10-01T00:25:45.046454",
            "endDate": "2024-10-01T01:25:45.046454",
            "actualStartDate": null,
            "actualEndDate": null
        },
        {
            "id": "d20dabd8-e537-44b4-bfab-a026e1ec3587",
            "activityId": 59,
            "instanceId": 335,
            "name": "Basic Data Manipulation with Pandas",
            "status": "Missed",
            "resourceStatus": "pending",
            "type": "assignments",
            "startDate": "2024-10-01T01:25:45.046454",
            "endDate": "2024-10-01T03:25:45.046454",
            "actualStartDate": null,
            "actualEndDate": null
        },
        {
            "id": "9fc21281-b005-4741-a729-3c6190af1f1b",
            "activityId": 59,
            "instanceId": 2583,
            "name": "Core Python Test",
            "status": "Missed",
            "resourceStatus": "pending",
            "type": "tests",
            "startDate": "2024-10-01T04:25:45.046454",
            "endDate": "2024-10-01T05:25:45.046454",
            "actualStartDate": null,
            "actualEndDate": null
        },
        {
            "id": "30133f65-13af-415f-a229-199d4154b32c",
            "activityId": 109,
            "instanceId": 1336,
            "name": "Building a Scalable Web Scraper with Data Storage and API Integration",
            "status": "Missed",
            "resourceStatus": "pending",
            "type": "projects",
            "startDate": "2024-10-01T06:25:45.046454",
            "endDate": "2024-10-04T07:13:45.046454",
            "actualStartDate": null,
            "actualEndDate": null
        },
        {
            "id": "e037f397-70ae-46c4-8b85-e866fb004e20",
            "activityId": 149,
            "instanceId": 903,
            "name": "Interview for Core Python, Generative AI, Machine learning",
            "status": "Missed",
            "resourceStatus": "pending",
            "type": "interviews",
            "startDate": "2024-10-04T08:13:45.046454",
            "endDate": "2024-10-04T09:13:45.046454",
            "actualStartDate": null,
            "actualEndDate": null
        },
        {
            "id": "416f6ccf-ffaf-4242-b047-894d2aa60117",
            "activityId": 158,
            "instanceId": 145,
            "name": "Coaching for Generative AI, Machine learning, Core Python, MLOPS, Artificial Intelligence",
            "status": "Missed",
            "resourceStatus": "pending",
            "type": "coaching_sessions",
            "startDate": "2024-10-04T10:13:45.046454",
            "endDate": "2024-10-04T11:13:45.046454",
            "actualStartDate": null,
            "actualEndDate": null
        },
        {
            "id": "ec72c6ba-ad72-4a1f-83a8-51eb495594d1",
            "activityId": 154,
            "instanceId": 272,
            "name": "Mentoring for Machine learning, Core Python, Generative AI, Artificial Intelligence, MLOPS",
            "status": "Missed",
            "resourceStatus": "pending",
            "type": "mentoring_sessions",
            "startDate": "2024-10-04T12:13:45.046454",
            "endDate": "2024-10-04T13:13:45.046454",
            "actualStartDate": null,
            "actualEndDate": null
        }
    ];
    const cep_summary = {
        "totalActivities": 16,
        "completedActivities": 2,
        "overallStatus": "Good",
        "totalTimeline": 7,
        "remainingTimeline": -108
    };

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
                    <td className="text-center cursor-pointer" onClick={() => onClickActivity(row?.type, row?.resourceStatus, row?.activityId, row?.instanceId)}>{index + 1}</td>
                    <td>{firstCap(row?.type || "")}</td>
                    <td>
                        <div className='d-flex justify-content-start align-items-start'>
                            <span className={statusDisplay(toLowerCase(row?.resourceStatus))}>
                                <div className='dot'></div>
                                <div className='status'>{row?.resourceStatus || ""}</div>
                            </span>
                        </div>
                    </td>
                    <td className='cursor-pointer ' onClick={() => onClickActivity(row?.type, row?.resourceStatus, row?.activityId, row?.instanceId)}><div className='text-primary'><u>{row?.name || ""}</u></div></td>
                    <td style={{ minWidth: "135px" }}>{row?.startDate ? moment(row?.startDate).format('MMM DD, yyyy') : '-'}</td>
                    <td style={{ minWidth: "135px" }}>{row?.endDate ? moment(row?.endDate).format('MMM DD, yyyy') : '-'}</td>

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

    return (
        <div>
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
            </div>

            <div className='d-flex justify-content-between mx-3'>
                <h5 className='my-auto'>
                    Candidate Activity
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

            </div>

            <CustomTableWithPage
                columnHeaders={<ColumnHeaders />}
                dataRows={<DataRows />}
                results={cep_activities}
            />
        </div>
    )
}

export default CandidateActivity