import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import SignupSigninDropdown from '../LandingPage/SignupSigninDropdown';
import AboutTraining from '../Training/AboutTraining/AboutTraining';
import MainHeaderLinks from '../LandingPage/MainHeaderLinks';
import FooterContent from '../LandingPage/FooterContent';

const ExploreTrainingInfo = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [value, setValue] = useState(null);



    // const onClickCard = (item) => {
    //     if (item.available === true) {
    //         setSelectedData(item);
    //         setModal(true);
    //         // if (localStorage.getItem("token")) {
    //         // } else {
    //         //     navigate('/signin');
    //         // }
    //     }
    // }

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
                    <AboutTraining />
                </div>
            </div>
            <FooterContent />
        </div>
    )
}

export default ExploreTrainingInfo