import React, { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { CERTIFICATION } from '../../assets';
import nextArrow from "../../assets/images/survey/next-arrow.png";
import prevArrow from "../../assets/images/survey/previous-arrow.png";
import ExtendTrainingsCard from '../../components/ExtendTrainingsCard/ExtendTrainingsCard';
import { Col, Modal, ModalBody } from 'reactstrap';
import { ButtonPrimary } from '../../components/Buttons/Buttons';
import Accordion from "react-bootstrap/Accordion";
import { getCertificateAPI } from '../../services/slices/certificationSlice';
import { useSelector } from 'react-redux';
import SignupSigninDropdown from '../LandingPage/SignupSigninDropdown';
import SearchCertificateInfo from '../ExploreFeature/SearchCertificateInfo';
import MainHeaderLinks from '../LandingPage/MainHeaderLinks';
import FooterContent from '../LandingPage/FooterContent';

const CertificationInfo = ({ type }) => {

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
                    <SearchCertificateInfo />
                </div>
            </div>
            <FooterContent />
        </div>
    )
}

export default CertificationInfo