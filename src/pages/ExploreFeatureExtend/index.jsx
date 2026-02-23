import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SignupSigninDropdown from '../LandingPage/SignupSigninDropdown'
import SearchCertification from './SearchCertification'
import './SearchFeature.scss'
import SearchInterviewer from './SearchInterviewer'
import SearchProject from './SearchProject'
import SearchTest from './SearchTest'
import SearchTraining from './SearchTraining'
import MainHeaderLinks from '../LandingPage/MainHeaderLinks'
import FooterContent from '../LandingPage/FooterContent'
import SearchCEPPlan from './SearchCEPPlan'

const ExploreFeatureExtend = () => {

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
                    <SearchTraining />
                    <div className='mt-5' />
                    <SearchTest />
                    <div className='mt-5' />
                    <SearchProject assignment={true} />
                    <div className='mt-5' />
                    <SearchProject assignment={false} />
                    <div className='mt-5' />
                    <SearchInterviewer type="interview" />
                    <div className='mt-5' />
                    <SearchInterviewer type="mentor" />
                    <div className='mt-5' />
                    <SearchInterviewer type="coach" />
                    <div className='mt-5' />
                    <SearchCertification type='ai' />
                    <div className='mt-5' />
                    <SearchCertification type='ml' />
                    <div className='mt-5' />
                    <SearchCEPPlan />
                </div>
            </div>
            <div className='mt-5'>
                <FooterContent />
            </div>
        </div>
    )
}

export default ExploreFeatureExtend