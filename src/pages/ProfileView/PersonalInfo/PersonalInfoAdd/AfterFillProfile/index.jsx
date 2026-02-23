import React, { useEffect, useState } from 'react'
import "./index.scss";
import { useNavigate } from 'react-router-dom';
import { getCEPActions, getCEPByTenantIDAPI } from '../../../../../services/slices/cepSlice';
import { useDispatch } from 'react-redux';
import { Loader } from '../../../../../components';

const AfterFillProfile = ({ text }) => {

    const [isCollageUser, setISCollageUser] = useState(null);

    const navigate = useNavigate();
    const dispatch = useDispatch();
    useEffect(() => {
        document.addEventListener('DOMContentLoaded', function () {
            const successIcon = document.querySelector('.success-icon');
            successIcon.style.transition = 'transform 0.5s ease-out';
            successIcon.style.transform = 'scale(0)';

            setTimeout(() => {
                successIcon.style.transform = 'scale(1.2)';
                setTimeout(() => {
                    successIcon.style.transform = 'scale(1)';
                }, 200);
            }, 100);
        });
    }, [])

    const checkForCEP = () => {
        dispatch(getCEPActions()).then((response) => {
            let status = response.data.response;
            console.log("--------status-----", status);
            if (status?.onboarded === "pending") {
                navigate("/cep_career_goals");
            } else if (status?.onboarded === "done") {
                if (status?.cep === "done") {
                    navigate(`/cep_overview_details/${status?.cep_plan_id}`);
                } else {
                    navigate("/cep_overview");
                }
            }
        })
    }

    useEffect(() => {
        dispatch(getCEPByTenantIDAPI({ id: localStorage.getItem("tenant_id") })).then((res) => {
            if (res?.data?.response?.length > 0) {
                setISCollageUser(true);
            } else {
                setISCollageUser(false);
            }
        })
    }, [])

    return (
        <div className='after-fill-main-profile d-flex justify-content-center align-items-center'>
            {isCollageUser === null && <Loader />}
            <div className='after-fill-personal-container'>
                <div className="success-icon">
                    <span className="checkmark">✓</span>
                </div>
                <h1>You're all set!</h1>
                <p className="subtitle">Thank you for completing your {text}. Now, choose how you'd like to begin your learning journey.</p>

                {isCollageUser === true ? <>
                    <div className="options-container">
                        <div className="option-card" onClick={() => checkForCEP()}>
                            <div className="option-icon">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="#3498db">
                                    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14h-2v-4H8v-2h4V7h2v4h4v2h-4v4z" />
                                </svg>
                            </div>
                            <div className="option-title">Show my Learning Plan</div>
                            <div className="option-description">Get personalized learning paths designed to help you achieve specific goals and master new skills step by step.</div>
                            <span className="time-estimate">Structured approach</span>
                        </div>
                    </div>
                </> : isCollageUser === false ? <>
                    <div className="options-container">
                        <div className="option-card" onClick={() => checkForCEP()}>
                            <div className="option-icon">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="#3498db">
                                    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14h-2v-4H8v-2h4V7h2v4h4v2h-4v4z" />
                                </svg>
                            </div>
                            <div className="option-title">Select a Learning Plan</div>
                            <div className="option-description">Get personalized learning paths designed to help you achieve specific goals and master new skills step by step.</div>
                            <span className="time-estimate">Structured approach</span>

                        </div>

                        <div className="option-card" onClick={() => navigate("/explore/trainings")}>
                            <div className="option-icon">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="#f39c12">
                                    <path d="M12 10.9c-.61 0-1.1.49-1.1 1.1s.49 1.1 1.1 1.1c.61 0 1.1-.49 1.1-1.1s-.49-1.1-1.1-1.1zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm2.19 12.19L6 18l3.81-8.19L18 6l-3.81 8.19z" />
                                </svg>
                            </div>
                            <div className="option-title">I'll Explore on My Own</div>
                            <div className="option-description">Browse freely through our library of courses, workshops, and resources at your own pace and based on your interests.</div>
                            <span className="time-estimate">Flexible experience</span>

                        </div>
                    </div>
                </> : <></>}
            </div>


        </div>
    )
}

export default AfterFillProfile