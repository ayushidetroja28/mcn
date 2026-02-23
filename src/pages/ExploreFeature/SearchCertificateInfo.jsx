import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { PARTICIPATION_MCN } from '../../assets';
import { ButtonComponent, Loader } from '../../components';
import { enrollCertificateAPI, getCertificateDetailsAPI } from '../../services/slices/certificationSlice';
import { firstCap } from '../../utils/utils';
import './SearchCertificateInfo.scss';

const SearchCertificateInfo = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [examData, setExamData] = useState([]);

    const { getCertificateDetailsData, loading } = useSelector((state) => state.certification)

    // const getCertificateDetailsData = {
    //     "id": "cert_ml_associate2",
    //     "name": "MCN certified Associate ML Engineer",
    //     "description": {
    //         "summary": "The Associate Machine Learning Engineer Certification equips learners with core machine learning principles, covering supervised and unsupervised learning, feature engineering, model evaluation, and optimization techniques. Participants will gain practical experience in building, training, and deploying ML models while understanding best practices for data preprocessing and performance tuning. The course also highlights real-world applications of ML and addresses ethical considerations in AI decision-making. By completing this certification, learners will establish a strong foundation in machine learning, validated through a rigorous test and a hands-on project.",
    //         "exam_overview": {
    //             "category": "Associate",
    //             "exam_duration": "150 minutes",
    //             "exam_format": "2 test, 2 project",
    //             "cost": "Free",
    //             "intended_candidate": "Individuals with a solid understanding of AI and machine learning principles, software developers implementing machine learning models in real-world applications, data scientists optimizing predictive models and deploying AI solutions, students and professionals advancing their expertise in AI/ML through specialized coursework, IT professionals and cloud engineers leveraging AI/ML services for scalable solutions, business analysts utilizing advanced machine learning techniques for data-driven insights, AI/ML practitioners refining model performance and interpretability, mid-level data scientists working on complex AI-driven projects, cloud architects designing AI-powered infrastructures, and product managers strategizing the development and deployment of AI-driven solutions.",
    //             "candidate_role_examples": [
    //                 "Machine Learning Engineer Associate",
    //                 "Data Scientist Associate",
    //                 "AI/ML Software Engineer",
    //                 "Business Intelligence Engineer",
    //                 "Applied Machine Learning Specialist",
    //                 "AI Solutions Architect Associate",
    //                 "Cloud ML Engineer",
    //                 "AI Product Engineer",
    //                 "AI Research Engineer"
    //             ],
    //             "languages_offered": "English"
    //         },
    //         "steps": [
    //             {
    //                 "title": "Complete the Prerequisites (Recommended):",
    //                 "description": [
    //                     "It is recommended that participants complete the foundational sections of the course, covering AI fundamentals, search-based problem-solving, machine learning basics, and ethical considerations.",
    //                     "Reviewing provided study materials will help in successfully passing the test and completing the project."
    //                 ]
    //             },
    //             {
    //                 "title": "Take the Certification Test:",
    //                 "description": [
    //                     "Attempt the test, which assesses core concepts covered in the course.",
    //                     "The test consists of multiple-choice and short-answer questions.",
    //                     "A minimum passing score of 70% is required to proceed to the project phase."
    //                 ]
    //             },
    //             {
    //                 "title": "Complete the Project:",
    //                 "description": [
    //                     "Submit the required project",
    //                     " The project will be evaluated based on clarity, argument quality, and depth of ethical analysis."
    //                 ]
    //             },
    //             {
    //                 "title": "Receive Your Certification:",
    //                 "description": [
    //                     " Upon successfully passing the test and project evaluation, participants will be awarded the Certificate.",
    //                     "The certificate can be downloaded and shared on professional platforms."
    //                 ]
    //             }
    //         ]
    //     },
    //     "trainings": [{
    //         "type": "training",
    //         "id": 124,
    //         "name": "Introduction to AI and ML",
    //     }, {
    //         "type": "training",
    //         "id": 5114,
    //         "name": "Zero to Hero Deep Learning",
    //     }],
    //     "activities": [


    //         {
    //             "sequence": 1,
    //             "type": "test",
    //             "id": 193,
    //             "name": "Associate Machine Learning",
    //             "required": true
    //         },
    //         {
    //             "sequence": 2,
    //             "type": "test",
    //             "id": 191,
    //             "name": "Associate Deep Learning",
    //             "required": true
    //         },
    //         {
    //             "sequence": 3,
    //             "type": "project",
    //             "id": 138,
    //             "name": "Deep Neural Network for Sentiment Analysis",
    //             "required": true
    //         },
    //         {
    //             "sequence": 4,
    //             "type": "project",
    //             "id": 134,
    //             "name": "Feature Engineering for Improved model performance",
    //             "required": true
    //         }]
    // }
    useEffect(() => {
        if (getCertificateDetailsData) {
            let examoverview = getCertificateDetailsData?.description?.exam_overview;
            const formattedArray = Object.entries(examoverview).map(([key, value]) => ({
                name: key.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase()), // Convert snake_case to Title Case
                data: Array.isArray(value) ? value.join(", ").replace(/,(?=[^,]*$)/, ", and") : value // Format arrays
            }));
            setExamData(formattedArray)
        }
    }, [getCertificateDetailsData])

    useEffect(() => {
        dispatch(getCertificateDetailsAPI({ id: id }));
    }, [])

    const clickOnEnroll = () => {
        if (localStorage.getItem("token")) {
            dispatch(enrollCertificateAPI({ id: id })).then((res) => {
                if (res?.data?.status === 200) {
                    toast.success(res?.data?.message);
                    navigate(`/certificate/overview`);
                } else if (res?.data?.statusCode === 400) {
                    toast.error(res?.data?.error_message);
                }

            })
        } else {
            localStorage.setItem("last_path", `/explore-extend/certificate/${id}`);
            navigate('/signin');
        }
    }


    return (
        <div className='certificate-info'>
            {loading && <Loader />}
            <div className="container-certificate">
                <div className="page-header">
                    <h1>{getCertificateDetailsData?.name}</h1>
                    <p className="lead-text">Build a strong foundation in AI and ML concepts and applications</p>

                    <div className="justify-content-between">
                        {getCertificateDetailsData?.activities?.[0]?.required === true ? <ButtonComponent name='Enroll Certificate' onClick={() => clickOnEnroll()} /> : <>
                            <ButtonComponent
                                name='Coming Soon..'
                                type="button"
                                variant="outline-primary" />
                        </>}
                        {/* <a href="#" className="btn btn-primary">Schedule your exam</a> */}

                        <div></div>
                    </div>
                </div>

                <h2>Exam overview</h2>
                <div className="exam-overview">
                    <div className="overview-header">
                        <h3 style={{ margin: "0px", color: "white" }}>{getCertificateDetailsData?.name}</h3>
                    </div>
                    <div className="overview-body">
                        {(examData || [])?.map((row, index) => (
                            <div className="info-card" key={index}>
                                <div className="info-card-label"><b>{row?.name}</b></div>
                                <div className="info-card-value">{(row?.data || "")}</div>
                            </div>

                        ))}

                        {getCertificateDetailsData?.trainings?.length > 0 && <div className="info-card">
                            <div className="info-card-label"><b>Prerequisites</b></div>
                            <div className="info-card-value">
                                <div className="prerequisite-title">Trainings</div>
                                <ol>
                                    {(getCertificateDetailsData?.trainings || [])?.map((row, index) => (
                                        <li key={index} className='cursor-pointer text-primary' onClick={() => navigate(`/training_overview/training?id=${row?.id}`)}>{row?.name}</li>
                                    ))}
                                </ol>
                            </div>
                        </div>}
                        <div className="info-card">
                            <div className="info-card-label"><b>Exam structure</b></div>
                            <div className="info-card-value">
                                {(getCertificateDetailsData?.activities || [])?.map((row, index) => (
                                    <div key={index}>
                                        <strong>{firstCap(row?.type)}:</strong> {row?.type === "interview" ? `${row?.required === true ? row?.name : "Coming Soon..."} ${row?.interview_type === 'ai_interview' ? `(AI Interview)` : `(Human Interview)`}` : (row?.required === true ? row?.name : "Coming Soon...")}<br />

                                    </div>

                                ))}

                            </div>
                        </div>

                    </div>
                </div>

                <div className="certification-benefits">
                    <h3 style={{ fontWeight: "700px" }}>{getCertificateDetailsData?.name}</h3>
                    <p>
                        {getCertificateDetailsData?.description?.summary}
                    </p>
                </div>

                <h2>Certification Process</h2>

                <div className="certification-process">
                    {getCertificateDetailsData?.description?.steps?.map((item, index) => <>
                        <div className="process-step">
                            <div className="process-number">{index + 1}</div>
                            <div className="process-content">
                                <div className="process-title"> {item?.title}</div>
                                {item?.description?.map((item) => <p>
                                    {item}
                                </p>)}
                                {index === 1 && <> <div className="highlighted-info">
                                    A minimum passing score of <strong>70%</strong> is required to proceed to the project phase.
                                </div></>}
                            </div>
                        </div>

                    </>)}

                </div>

                <div className="badge-container">
                    <div className="badge-info">
                        <h3 style={{ marginTop: "0px" }}>Ready to get MCN Certified?</h3>
                        {/* <a href="#" className="btn btn-primary">Enroll Certificate</a> */}
                        {getCertificateDetailsData?.activities?.[0]?.required === true ? <ButtonComponent name='Enroll Certificate' onClick={() => clickOnEnroll()} /> : <>
                            <ButtonComponent
                                name='Coming Soon..'
                                type="button"
                                variant="outline-primary" />
                        </>}
                    </div>
                    <div className="badge-image">
                        <img src={PARTICIPATION_MCN} height={100} alt="MCN Certification Badge" />
                    </div>
                </div>
            </div>


        </div>
    )
}

export default SearchCertificateInfo