import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import SearchCertificateInfo from '../ExploreFeature/SearchCertificateInfo';
import FooterContent from '../LandingPage/FooterContent';
import MainHeaderLinks from '../LandingPage/MainHeaderLinks';
import SignupSigninDropdown from '../LandingPage/SignupSigninDropdown';
import CEPPlanDetailInfo from './CEPPlanDetailInfo';
import { useState } from 'react';

const CEPPlanInfo = ({ type }) => {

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
                    <CEPPlanDetailInfo value={value} />
                </div>
            </div>
            <FooterContent />
        </div>
    )
}

export default CEPPlanInfo