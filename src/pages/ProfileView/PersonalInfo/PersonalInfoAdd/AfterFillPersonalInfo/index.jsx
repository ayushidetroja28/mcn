import React, { useEffect } from 'react'
import "./index.scss";
import { useNavigate } from 'react-router-dom';

const AfterFillPersonalInfo = () => {
    const navigate = useNavigate();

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
    return (
        <div className='after-fill-main'>
            <div className="after-fill-personal-container">
                <div className="success-icon">
                    <span className="checkmark">✓</span>
                </div>
                <h1>Personal Information Saved!</h1>
                <p className="subtitle">Thank you for providing your basic details. Would you like to complete your profile now?</p>

                <div className="options-container">
                    <div className="option-card complete-now" onClick={() => navigate("/profileview/softSkills")}>
                        <div className="option-icon">→</div>
                        <div className="option-title">Complete Now</div>
                        <div className="option-description">Finish setting up your profile with additional information to get the most out of your account.</div>
                        <span className="time-estimate">~5 minutes</span>
                    </div>

                    <div className="option-card skip-for-now" onClick={() => navigate("/profileview/personalInfo/profile")}>
                        <div className="option-icon">⏱️</div>
                        <div className="option-title">Skip For Now</div>
                        <div className="option-description">Continue to your account dashboard and complete your profile later.</div>
                        <span className="time-estimate">Anytime later</span>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default AfterFillPersonalInfo