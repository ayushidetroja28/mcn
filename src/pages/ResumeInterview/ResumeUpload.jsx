import moment from 'moment';
import { useState } from 'react';
import pdfToText from 'react-pdftotext';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
    Label
} from "reactstrap";
import group from "../../assets/images/icons/group.png";
import listIcon from "../../assets/images/survey/group-16@3x.png";
import { saveResumeDataAPI, textGenerateAPI } from '../../services/slices/authSlice';
import { scheduleInterviewAPI } from '../../services/slices/sessionSlice';
import { groqConfig, groqQuery, groqQueryUrl, groqQuestionQuery, normalConfig, readFileAsync } from '../../utils/utils';
import EmailFillupModal from './Modal/EmailFillupModal';
import LoadingModal from './Modal/LoadingModal';
import TargetingJobModal from './Modal/TargetingJobModal';


const ResumeUpload = () => {
    const [loading, setIsLoading] = useState(false);
    const [modal, setModal] = useState(false);
    const [modalJOB, setModalJOB] = useState(false);
    const [data, setData] = useState(null);
    const [mainPayload, setMainPayload] = useState(null);
    const guest_user = localStorage.getItem('guest_user');
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [key, setKey] = useState("normal_role");
    const [job_description, setJobDescription] = useState("");
    const [targetFile, setTargetFile] = useState(null);

    let count = 0;

    const dummyQuestionArray = ["Give a brief introduction about yourself and explain your role in the {last_project_name} in {last_company_name}", "Questions on based on given skill", "What was the toughest challenge faced in your career and why do you consider it the toughest?"]

    // const dummyQuestionArray = ["Give a brief introduction about yourself and explain your role in the {last_project_name} in {last_company_name}", "Questions on based on given skill", "Questions on based on given skill", "What was the toughest challenge faced in your career and why do you consider it the toughest?", "Questions on based on given skill", "Questions on based on given skill", "Questions on based on given skill", "Give an example of how you have demonstrated problem solving skills in your prior projects.", "What is the latest trend in the world of IT and why do you think it has potential?", "What steps do you take to keep yourself updated on evolving trends in the technical field?"]

    const getAllInfo = (text, file, jd) => {
        setTimeout(async () => {
            if (guest_user === "false") {
                const [questionData, resumeUrl] = await Promise.all([jd ? getQuestionInfo(text, jd) : getQuestionInfo(text), updateResumeonS3(file[0])]);
                console.log("------questionData-----", questionData);

                if (questionData === 429) {
                    if (count <= 2) {
                        changePDF(file);
                    } else {
                        setIsLoading(false);
                        toast.error("Something went wrong!")
                    }
                } else {
                    // setIsLoading(false);
                    let questions = (questionData);
                    let payload = {
                        "guest_user": false,
                        "questions": questions,
                        "resume_url": resumeUrl,
                        "email": localStorage.getItem('email')
                    }
                    dispatch(saveResumeDataAPI(payload)).then((mainRes) => {
                        // setIsLoading(false);
                        if (mainRes?.data?.statusCode === 200) {
                            dispatch(scheduleInterviewAPI({
                                path: "/interview-requests", data: {
                                    resume_evaluation_id: mainRes?.data?.response?.id,
                                    subject: "Resume Interview",
                                    description: "Resume Interview",
                                    interview_date: moment().format('YYYY-MM-DDTHH:mm:ss'),
                                    requested_time_slots: {
                                        "slot1": moment().format("hh:mm a") + " - " + moment().add(30, 'minutes').format("hh:mm a")
                                    },
                                    "interview_type": "resume_evaluation",
                                    "email": localStorage.getItem("email"),
                                    interviewer_id: 411
                                }
                            })
                            ).then((scheduleRes) => {
                                if (scheduleRes?.data?.statusCode === 200) {
                                    setIsLoading(false);
                                    navigate("/resume_interview/instruction/" + scheduleRes?.data?.response?.instance_id);
                                } else {
                                    setIsLoading(false);
                                    scheduleRes?.data?.response && toast.error(scheduleRes?.data?.response);
                                }
                            })
                        } else if (mainRes?.data?.statusCode === 200) {
                            setIsLoading(false);
                            toast.error(mainRes?.data?.error || "Error from api side!")
                        } else {
                            setIsLoading(false);
                            toast.error(mainRes?.data?.error || "Error from api side!")
                        }
                    })
                }
            } else {
                const [profileData, questionData, resumeUrl] = await Promise.all([getProfileInfo(text), jd ? getQuestionInfo(text, jd) : getQuestionInfo(text), updateResumeonS3(file[0])]);

                if (profileData === 429 || questionData === 429) {
                    if (count <= 2) {
                        changePDF(file);
                    } else {
                        setIsLoading(false);
                        toast.error("Something went wrong!")
                    }
                } else {
                    setIsLoading(false);
                    let profile = JSON.parse(profileData);
                    let questions = (questionData);
                    console.log("-----profile-----", profile);
                    // console.log("-----questions-----", questions);
                    if (!profile?.personalInfo?.email || profile?.personalInfo?.email == "null" || profile?.personalInfo?.email == null || !profile?.personalInfo?.email.includes("@")) {
                        setData({ email: profile?.personalInfo?.email || "", phone_number: profile?.personalInfo?.contact?.replaceAll("-", "") || "" })
                        setMainPayload({
                            "guest_user": true,
                            "email": "",
                            "phone_number": profile?.personalInfo?.contact?.replaceAll("-", ""),
                            "details": profile,
                            "questions": questions,
                            "resume_url": resumeUrl
                        })
                        setModal(true);
                    } else {
                        let payload = {
                            "guest_user": true,
                            "email": profile?.personalInfo?.email,
                            "phone_number": profile?.personalInfo?.contact?.replaceAll("-", ""),
                            "details": profile,
                            "questions": questions,
                            "resume_url": resumeUrl
                        }
                        dispatch(saveResumeDataAPI(payload)).then((mainRes) => {
                            setIsLoading(false);
                            if (mainRes?.data?.statusCode === 200) {
                                localStorage.setItem("resumeEmail", profile?.personalInfo?.email)
                                localStorage.setItem("user_type", "candidate");
                                toast.success("Resume upload successfully!")
                                navigate("/signup/candidate");
                            } else if (mainRes?.data?.statusCode === 200) {
                                toast.error(mainRes?.data?.error || "Error from api side!")
                            } else {
                                toast.error(mainRes?.data?.error || "Error from api side!")
                            }
                        })
                    }
                }

            }
        }, 1000);
    }

    const changePDF = async (file, jd) => {
        if (file[0].type.includes("pdf")) {
            count++;
            pdfToText(file[0]).then(async (text) => {
                jd ? getAllInfo(text, file, jd) : getAllInfo(text, file);
            }).catch((error) => {
                console.error("Failed to extract text from pdf")
                return null;
            })
        } else if (file[0].type.includes("document")) {
            // setIsLoading(false);
            // toast.error("Please upload only pdf or word resume!")
            const base64 = await new Promise((res) => {
                const reader = new FileReader();
                reader.addEventListener('load', () => {
                    res(reader.result.split("base64,")[1])
                });
                reader.readAsDataURL(file[0]);
            });
            dispatch(textGenerateAPI({
                "file_type": "docx",
                "base64_string": base64
            })).then((res) => {
                if (res?.data?.statusCode === 200) {
                    jd ? getAllInfo(res?.data?.message, file, jd) : getAllInfo(res?.data?.message, file);
                } else {
                    console.error("Failed to extract text from pdf");
                }
            })
            // console.log("-----a--", base64);
        } else {

            setIsLoading(false);
            toast.error("Please upload only pdf or word resume!")
        }
    }

    const getProfileInfo = async (text) => {
        const response = await fetch(groqQueryUrl, { method: 'POST', headers: groqConfig.headers, body: JSON.stringify(groqQuery(text)) });
        if (response.status === 200) {
            const data = await response.json();
            return data?.choices?.[0]?.message?.content;
        } else if (response.status === 429) {
            return 429;
        } else {
            console.log("---response-----Profile---", response);
            return null;
        }
    }

    const updateResumeonS3 = async (file) => {
        const fileContent = await readFileAsync(file);
        const response = await fetch(process.env.REACT_APP_API_UPLOAD_FILE + "/signed_url", { method: 'POST', headers: normalConfig.headers, body: JSON.stringify({ filename: file?.name, tag: "projects", }) });
        if (response.status === 200) {
            const data = await response.json();
            let url = data?.response?.generated_url;
            const response2 = await fetch(data?.response?.generated_url, { method: 'PUT', headers: { "Content-Type": "application/octet-stream", }, body: (fileContent) });
            if (response2.status === 200) {
                // const data2 = await response2.json();
                return url.split("?")[0];
            } else {
                return null;
            }
        } else {
            return null;
        }
    }

    const getQuestionInfo = async (text, jd) => {
        let newText = jd ? (text + jd) : text;

        const response2 = await fetch(groqQueryUrl, { method: 'POST', headers: groqConfig.headers, body: JSON.stringify(groqQuestionQuery(newText)) });
        if (response2.status === 200) {
            const data2 = await response2.json();
            let mainData = JSON.parse(data2?.choices?.[0]?.message?.content);
            let lastCompanyName = mainData?.lastCompanyName;
            let lastProjectName = mainData?.lastProjectName;
            let questions = mainData?.questions;
            let a = [];
            let b = 0;
            console.log("------mainData----", mainData);

            dummyQuestionArray.map((item, index) => {
                if (index === 0) {
                    a.push({ "question": `Give a brief introduction about yourself and explain your role${lastProjectName ? ` in the ${lastProjectName}` : ""} ${lastCompanyName ? ` in ${lastCompanyName}` : ""}` })
                } else if (index === 2) {
                    a.push({ "question": `What was the toughest challenge faced in your career and why do you consider it the toughest?` })
                } else {
                    a.push({ "question": questions?.[b]?.question });
                    b++;
                }
                // if (index === 0) {
                //     a.push({ "question": `Give a brief introduction about yourself and explain your role${lastProjectName ? ` in the ${lastProjectName}` : ""} ${lastCompanyName ? ` in ${lastCompanyName}` : ""}` })
                // } else if (index === 3) {
                //     a.push({ "question": `What was the toughest challenge faced in your career and why do you consider it the toughest?` })
                // } else if (index === 7) {
                //     a.push({ "question": `Give an example of how you have demonstrated problem solving skills in your prior projects.` })
                // } else if (index === 8) {
                //     a.push({ "question": `What is the latest trend in the world of IT and why do you think it has potential?` })
                // } else if (index === 9) {
                //     a.push({ "question": `What steps do you take to keep yourself updated on evolving trends in the technical field?` })
                // } else {
                //     a.push({ "question": questions?.[b]?.question });
                //     b++;
                // }

            })
            return a;
        } else if (response2.status === 429) {
            return 429;
        } else {
            console.log("---response-----Question---", response2);
            return null;
        }


        // const response = await fetch(queryURL, { method: 'POST', headers: questionQueryConfig.headers, body: JSON.stringify(oneSkillQuery(fileName)) });
        // if (response.status === 200) {
        //     const data = await response.json();
        //     const response2 = await fetch(queryURL, { method: 'POST', headers: questionQueryConfig.headers, body: JSON.stringify(questionQuery(fileName, data?.answer)) });
        //     if (response2.status === 200) {
        //         const data2 = await response2.json();
        //         // const b = data2?.answer.split(`{"question"`)
        //         // let c = `[{"question"` + b[1];
        //         return data2?.answer;
        //     } else {
        //         return null;
        //     }
        // } else {
        //     return null;
        // }
    }

    const submit = (values) => {
        setModal(false);
        localStorage.setItem("resumeEmail", values?.email)
        let payload = {
            "email": values?.email,
            "phone_number": mainPayload.phone_number,
            "details": mainPayload.details,
            "questions": mainPayload.questions,
            "resume_url": mainPayload.resume_url,
            "guest_user": mainPayload.guest_user,
        }
        dispatch(saveResumeDataAPI(payload)).then((mainRes) => {
            setIsLoading(false);
            if (mainRes?.data?.statusCode === 200) {
                localStorage.setItem("user_type", "candidate");
                toast.success("Resume upload successfully!")
                navigate("/signup/candidate");
            } else if (mainRes?.data?.statusCode === 200) {
                toast.error(mainRes?.data?.error || "Error from api side!")
            } else {
                toast.error(mainRes?.data?.error || "Error from api side!")
            }
        })
    }

    const TestCommon = (props) => {
        return (
            <div
                style={{ paddingLeft: "100px", paddingRight: "100px" }}
                className={`test-common-user-wrapper test-common-user-wrapper-${props.variant}`}
            >
                <div
                    className={`test-common-user-wrapper-left test-common-user-wrapper-left-${props.variant}`}
                >
                    <h1 className="header-2 test-common-user-card-header">
                        {props.header}
                    </h1>
                    {props.variant === "secondary" && (
                        <div className="testimg-col">
                            <img
                                className={`test-common-user-image test-common-user-image-${props.variant}`}
                                src={group}
                                alt="banner"
                            />
                        </div>
                    )}
                    <ul
                        className={`test-common-user-list ${props.test ? "test" : ""
                            }-common-instructions-list`}
                    >
                        {props.list.map((item, index) => {
                            return (
                                <li
                                    className={`text-2a test-common-user-list-item test-list-color-${props.test ? "test" : ""
                                        }`}
                                    key={index}
                                >
                                    <img
                                        className="test-common-user-list-image"
                                        src={listIcon}
                                        alt="list item"
                                    />
                                    <p>{item}</p>
                                </li>
                            );
                        })}
                    </ul>
                    {/* <h6 className="header-4 test-common-user-sub-header">
                        {props.subheader}
                    </h6> */}

                    <label
                        htmlFor="profilePic"
                        className="cursor-pointer"
                    >
                        <Label className="form-Label"></Label>
                        <div className="position-relative">
                            <div className='d-flex'>
                                <div className='text-white bg-primary px-3 py-2 rounded-1'>
                                    UPLOAD RESUME
                                </div>
                                <div className='ms-2 my-auto'>
                                    Please upload only pdf resume
                                </div>
                            </div>

                        </div>
                        <input
                            hidden
                            type="file"
                            name='profilePic'
                            id='profilePic'
                            accept="pdf/*"
                            placeholder="Select resume"
                            onChange={(e) => {
                                if (e.target.files?.length > 0) {
                                    setTargetFile(e.target.files);
                                    setModalJOB(true);
                                }
                            }}

                        />
                    </label>
                </div>
                {props.variant !== "secondary" && (
                    <div className="testimg-col">
                        <img className="test-common-user-image" src={group} alt="banner" />
                    </div>
                )}
            </div>
        );
    }

    const submitJOB = (value) => {
        setModalJOB(false);
        setJobDescription(value);
        setIsLoading(true);
        changePDF(targetFile, value);
    }

    return (
        <div className='w-100 d-flex flex-column justify-content-center align-items-center' style={{ marginTop: localStorage.getItem("guest_user") === 'false' ? '0px' : "-50px" }}>
            {/* {loading && <LoaderUpload />} */}
            {loading && <LoadingModal modal={loading} setModal={setIsLoading} text={["In the works.", "Unleashing AI power.", "Hold on tight."]} />}
            {modal && <EmailFillupModal modal={modal} setModal={setModal} data={data} submit={submit} />}
            {modalJOB && <TargetingJobModal modal={modalJOB} submitJOB={submitJOB} text="Are you targeting a specific job role?" />}


            <div className="test-instructions-container px-5 py-0">
                <h1 className="header-1 test-instructions-header">
                    Instructions for resume interview:
                </h1>

                <TestCommon
                    header={`Hey, please read the instructions carefully and begin the interview`}
                    list={[
                        "Try to answer all the questions to get a good score.",
                        "Please ensure that your mike and speaker are working properly before starting the interview.",
                        "Listen to the question carefully, and use the replay button if you need to listen again.",
                        "Please utilize the 'Skip' option if you do not know the answer to a question.",
                        "Please click on the 'Start Recording' button to begin recording your answer.",
                        "During the interview, make use of the 'Relevant' and 'Irrelevant' options to provide feedback on questions.",
                        "If your answer was not correctly captured in text, there is possibility to get an irrelevant question. You can mark the question as 'Irrelevant - prior answer not captured correctly'",
                        "After the last question is asked, you will get option to submit your interview.",
                    ]}
                    buttonText="Upload Resume"
                />
            </div>
        </div>
    )
}

export default ResumeUpload