import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import SignupSigninDropdown from '../LandingPage/SignupSigninDropdown';
import ViewProject from '../Projects/ViewProject/ViewProject';
import MainHeaderLinks from '../LandingPage/MainHeaderLinks';
import FooterContent from '../LandingPage/FooterContent';

const ExploreProjectInfo = (props) => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [value, setValue] = useState(null);


    return (
        <div>
            <div className='landing-page'>
                <div className="main position-fixed top-0 top-bar" style={{ background: "#FFFFFF", zIndex: 10 }}>
                    <div className="logWrapper cursor-pointer" onClick={() => navigate("/")}>

                        <span className="myCareerNext">
                            <span className="my-text text-primary">my</span>
                            <span className="career-text text-warning">CareerNext</span>
                        </span>
                    </div>
                    <MainHeaderLinks />
                    <SignupSigninDropdown setValue={setValue} value={value} />
                </div>
            </div>
            <div className='padding-top-responsive'>
                <div className='px-5 match-candidate-filter extend-top-margin' >
                    {props?.assignment ? <ViewProject assignment /> : <ViewProject />}

                </div>

            </div>
            <FooterContent />
        </div>
    )
}

export default ExploreProjectInfo