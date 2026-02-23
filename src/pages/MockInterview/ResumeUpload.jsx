import { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { getSkillFromResumeAPI, startMockInterviewAPI } from '../../services/slices/mockAISlice';
import MockInterviewScreen from './MockInterviewScreen';
import { cancelInterviewByCandidateAPI, scheduleInterviewAPI } from '../../services/slices/sessionSlice';
import { dateToIOS } from '../../utils/utils';
import moment from 'moment';
import Select from "react-select";
import { Loader } from '../../components';
import { toast } from 'react-toastify';
import { Progress } from 'rsuite';
const { v4: uuidv4 } = require("uuid");

const ResumeUpload = () => {
    const [isInterviewStarted, setIsInterviewStarted] = useState(false);
    const [uploadedFile, setUploadedFile] = useState(null);
    const [skills, setSkills] = useState([]);
    const [role, setRole] = useState(null);
    const [firstQuestion, setFirstQuestion] = useState('');
    const [progress, setProgress] = useState('');
    const [interviewID, setInterviewID] = useState('');
    const interviewInstanceID = useRef(null);
    const aiFeedback = useRef(false);
    const [loader, setLoader] = useState(false);
    const [data, setData] = useState([{ value: "", label: "Job Role", isdisabled: true, ishidden: true }, { value: "Senior Software Engineer", label: "Senior Software Engineer" }, { value: "Python Developer", label: "Python Developer" }, { value: "Full Stack Developer", label: "Full Stack Developer" }, { value: "DevOps Engineer", label: "DevOps Engineer" }, { value: "Data Scientist", label: "Data Scientist" }, { value: "System Architect", label: "System Architect" }]);

    const handleStartInterview = () => {
        let payloadMock = {
            "action": "start_interview",
            "username": localStorage.getItem('user_name'),
            "job_role": role,
            "skills": skills,
        }
        let payload = {};
        payload.subject = "Mock Interview";
        payload.description = "Mock Interview";
        payload.skills_and_level = skills;
        payload.username = localStorage.getItem('user_name');
        payload.requested_time_slots = {
            "slot1": moment(new Date()).format("hh:mm a") + " - " + moment(new Date()).add(30, 'minutes').format("hh:mm a")
        };
        payload.meeting_id = uuidv4();
        payload.interview_date = dateToIOS(new Date());
        payload.interviewer_id = 411;
        payload.interview_type = "agent_resume_interview";

        dispatch(scheduleInterviewAPI({ path: '/agent_resume_interview_operations', data: payload })).then((intRes) => {
            console.log("----intRes----", intRes);
            if (intRes?.data?.statusCode === 200) {

                interviewInstanceID.current = intRes?.data?.response?.instance_id;
                dispatch(startMockInterviewAPI(payloadMock)).then((res) => {
                    console.log("-----startMockInterviewAPI-------", res);
                    if (res?.data?.status === 'active' && res?.status === 200) {
                        let data = res?.data;
                        setLoader(false);
                        setInterviewID(data?.interview_id);
                        setFirstQuestion(data?.message);
                        setProgress(data?.progress);
                        setIsInterviewStarted(true);
                    } else {
                        setLoader(false);
                        toast.error(intRes?.data?.error_message || "Error in start interview api!");
                    }
                })
            } else {
                setLoader(false);
                toast.error(intRes?.data?.error_message)
            }
        })
    };

    const fileInputRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);
    const dispatch = useDispatch();
    const handleClick = () => {
        fileInputRef.current.click();
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const files = e.dataTransfer.files;

        if (files.length > 0) {
            setLoader(true);
            handleFileUpload(files[0]);
        }
    };

    const handleFileChange = (e) => {
        if (e.target.files.length > 0) {
            setLoader(true);
            handleFileUpload(e.target.files[0]);
        }
    };

    const handleFileUpload = async (file) => {
        if (
            file.type === 'application/pdf' ||
            file.type === 'application/msword' ||
            file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
        ) {
            const base64 = await new Promise((res) => {
                const reader = new FileReader();
                reader.addEventListener('load', () => {
                    res(reader.result.split("base64,")[1])
                });
                reader.readAsDataURL(file);
            });
            dispatch(getSkillFromResumeAPI({
                "action": "extract_skills",
                "resume_base64": base64,
            })).then((res) => {
                if (res?.status === 200) {
                    setLoader(false);
                    setSkills(res?.data?.skills || [])
                    setUploadedFile(file);
                }
                console.log("-----res------", res);
            })
        } else {
            setLoader(false);
            alert('Please upload a PDF or Word document.');
        }
    };

    useEffect(() => {
        const handleBeforeUnload = (event) => {

            // You can add logic here to determine if a prompt is necessary,
            // for example, based on unsaved form data.
            const shouldPrompt = true; // Replace with your actual condition

            if (shouldPrompt) {
                // Standard way to prompt the user with a confirmation dialog.
                // Modern browsers often display a generic message and may not
                // show your custom message directly in the dialog.
                event.preventDefault();
                event.returnValue = ''; // Setting returnValue to an empty string triggers the prompt
            }
        };

        window.addEventListener('beforeunload', handleBeforeUnload);

        // Cleanup function to remove the event listener when the component unmounts
        return () => {
            window.removeEventListener('beforeunload', handleBeforeUnload);
        };
    }, []);

    useEffect(() => {
        return () => {
            if (interviewInstanceID.current && aiFeedback.current === false) {
                dispatch(cancelInterviewByCandidateAPI({
                    path: '/interview-requests', data: {
                        "id": interviewInstanceID.current,
                        "status": "cancelled",
                        "interviewer_id": 411
                    }
                }))
            }
        };
    }, [])


    return (
        <>
            {loader && <Loader />}

            {isInterviewStarted ? <>
                <MockInterviewScreen firstQuestion={firstQuestion} interview_id={interviewID} progress={progress} interviewInstanceID={interviewInstanceID.current} aiFeedback={aiFeedback} />
            </> :
                <div className='upload-resume-mock-interview'>
                    <div className={"uploadScreen"}>
                        <h1>Upload Your Resume</h1>
                        <p>Upload your resume to start the AI-powered mock interview experience. We support PDF and Word documents.</p>
                        <div
                            className={`${"uploadZone"} ${isDragging ? "dragover" : ''}`}
                            onClick={handleClick}
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                        >
                            {uploadedFile ? (
                                <>
                                    <div className={"uploadIcon"}>✅</div>
                                    <div className={"uploadText"}>{uploadedFile.name}</div>
                                    <div className={"uploadSubtext"}>Resume uploaded successfully</div>
                                </>
                            ) : (
                                <>
                                    <div className={"uploadIcon"}>📄</div>
                                    <div className={"uploadText"}>Drop your resume here</div>
                                    <div className={"uploadSubtext"}>or click to browse files</div>
                                </>
                            )}
                            <input
                                type="file"
                                className={"fileInput"}
                                ref={fileInputRef}
                                accept=".pdf,.doc,.docx"
                                onChange={handleFileChange}
                            />
                        </div>

                        <div className='d-flex justify-content-center align-items-center'>
                            <div className='relation-select select-relation-mock-interview'>
                                {/* <div className='label'>Select Role</div> */}
                                <Select
                                    menuPlacement='top'
                                    disabled={!uploadedFile}
                                    isOptionDisabled={(e) => e.isdisabled}
                                    className="React mt-1"
                                    classNamePrefix="select"
                                    defaultValue={data[0]}
                                    options={data}
                                    onChange={(e) => {
                                        setRole(e.value);
                                    }}
                                />
                            </div>
                        </div>
                        <button
                            className={"startBtn mt-3"}
                            onClick={() => {
                                setLoader(true);
                                handleStartInterview();
                            }}
                            disabled={!role || !uploadedFile}
                        >
                            Start Interview
                        </button>
                    </div>

                </div>
            }
        </>

    )
}

export default ResumeUpload