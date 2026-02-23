import React, { useEffect, useState } from 'react';
import "./index.scss";
import moment from 'moment/moment';
import { useNavigate } from 'react-router-dom';
import AboutUs from './AboutUs';
import ContactUs from './ContactUs';
import Careers from './Careers';
import PrivacyPolicy from './PrivacyPolicy';
import Terms from './Terms';
import Refunds from './Refunds';
import Testimonials from './Testimonials';
import MainHeaderLinks from '../MainHeaderLinks';
import SignupSigninDropdown from '../SignupSigninDropdown';
import FooterContent from '../FooterContent';

const AboutCareerPage = ({ selectedTab }) => {

    const navigate = useNavigate();
    const [value, setValue] = useState(null);

    useEffect(() => {
        setTimeout(() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }, 500);
    }, [selectedTab])

    return (
        <div className='about-career-pages'>
            <div className="landing-page">
                <div className="main position-fixed top-0 top-bar" style={{ background: "#FFFFFF" }}>

                    <div className="logWrapper">
                        <span className="myCareerNext cursor-pointer" onClick={() => {
                            navigate("/")
                        }}>
                            <span className="my-text text-primary">my</span>
                            <span className="career-text text-warning">CareerNext</span>
                        </span>
                    </div>

                    <MainHeaderLinks selectedTab={selectedTab} />
                    <SignupSigninDropdown setValue={setValue} value={value} />
                </div>
            </div>

            <div className='padding-top-responsive'>
                {selectedTab === 0 ? <>
                    <AboutUs />
                </> : selectedTab === 1 ? <>
                    <PrivacyPolicy />
                </> : selectedTab === 2 ? <>
                    <Careers />
                </> : selectedTab === 3 ? <>
                    <ContactUs />
                </> : selectedTab === 4 ? <>
                    <Testimonials />
                </> : selectedTab === 6 ? <>
                    <Terms />
                </> : selectedTab === 7 ? <>
                    <Refunds />
                </> : <></>}
            </div>


            <FooterContent />
        </div>
    )
}

export default AboutCareerPage