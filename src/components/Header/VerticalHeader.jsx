import React, { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import dropdown from "../../assets/images/down.png";
import coin from "../../assets/images/icons/coin.png";
import manager from "../../assets/images/icons/manager.png";

import html2canvas from 'html2canvas';
import { useDispatch } from 'react-redux';
import { Evaluate, Job, Network, ReadingBookActive } from '../../assets';
import reportImage from "../../assets/images/survey/sign-warning-icon-png-7.png";
import { getFileUploadURL } from '../../services/slices/projectSlice';
import { setImageAndUrl } from '../../services/slices/reportIssueSlice';
import Loader from '../Loader';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';

const VerticalHeader = ({ candidateRankCardData, getTokenTransactionsData, setShow }) => {
    const [showProfileDropdown, setShowProfileDropdown] = useState(false);
    const [showNetworkDropdown, setShowNetworkDropdown] = useState(false);
    const [showEvaluateDropdown, setShowEvaluateDropdown] = useState(false);
    const [showExploreDropdown, setShowExploreDropdown] = useState(false);
    const [loader, setLoader] = useState(false);
    const tenant_id = localStorage.getItem("tenant_id");
    const dispatch = useDispatch()
    const location = useLocation()
    const toggleProfileDropdown = () => {
        setShowProfileDropdown(!showProfileDropdown);
        setShowNetworkDropdown(false);
        setShowEvaluateDropdown(false);
        setShowExploreDropdown(false);
    };
    const toggleNetworkDropdown = () => {
        setShowNetworkDropdown(!showNetworkDropdown);
        setShowProfileDropdown(false);
        setShowEvaluateDropdown(false);
        setShowExploreDropdown(false);
    };
    const toggleEvaluateDropdown = () => {
        setShowEvaluateDropdown(!showEvaluateDropdown);
        setShowExploreDropdown(false);
        setShowProfileDropdown(false);
        setShowNetworkDropdown(false);
    };
    const toggleExploreDropdown = () => {
        setShowExploreDropdown(!showExploreDropdown);
        setShowEvaluateDropdown(false);
        setShowProfileDropdown(false);
        setShowNetworkDropdown(false);
    };

    const navigate = useNavigate();
    const myPromise = new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve()
        }, 1000);
    });

    const { getUserPaymentData } = useSelector((state) => state.profile);

    const onClickIcon = (path) => {
        if (setShow) { setShow(false) }
        // if (getUserPaymentData?.no_of_free_days !== 9999) {
        //     if (getUserPaymentData?.days_on_platform > getUserPaymentData?.no_of_free_days) {
        //         toast.error("Please upgrade your plan!")
        //         navigate("/profileview/personalInfo");
        //     } else {
        //         navigate(path);
        //     }
        // } else {
        //     navigate(path);
        // }
        navigate(path);
    }

    return (
        <div className="sidebar">
            {loader && <Loader />}
            <div className="side sidenav">
                <h5 className="your-profile mt-3">Header</h5>
                <div className="Path-2"></div>
                <div>
                    <div>
                        <NavLink
                            className="navigation-container-nav-link"
                            to={"#"}
                            data-bs-toggle="collapse"
                            data-bs-target="#explore"
                            aria-expanded={true}
                            onClick={toggleExploreDropdown}
                        >
                            <div className="navigation-layout-nav-link-container">

                                <div
                                    className="nav-link-image"
                                > <img alt="" src={Network} width={24} />
                                </div>
                                <h3 className="link-text nav-link-text">
                                    Explore
                                </h3>
                                <img
                                    className="my-auto ms-2"
                                    src={dropdown}
                                    height={12}
                                    alt=""
                                />
                            </div>
                        </NavLink>
                        <div
                            className={`${showExploreDropdown ? "show" : ""} collapse`}
                            id="explore"
                        >
                            <ul className="btn-toggle-nav list-unstyled fw-normal pb-3 small ms-4">
                                <li className="link-dark">
                                    <a
                                        className='cursor-pointer'
                                        onClick={() => onClickIcon("/explore/projects")}
                                    >
                                        Projects
                                    </a>
                                </li>
                                <li className="link-dark">
                                    <Link
                                        className='cursor-pointer'
                                        onClick={() => onClickIcon("/explore/assignments")}
                                    >
                                        Assignment
                                    </Link>
                                </li>
                                <li className="link-dark">
                                    <Link
                                        className='cursor-pointer'
                                        onClick={() => onClickIcon("/explore/trainings")}
                                    >
                                        Trainings
                                    </Link>
                                </li>
                                <li className="link-dark">
                                    <Link
                                        className='cursor-pointer'
                                        onClick={() => onClickIcon("/explore/tests")}
                                    >
                                        Test
                                    </Link>
                                </li>
                                {tenant_id !== 'COMMAHBS' && <>
                                    <li className="link-dark">
                                        <Link
                                            className='cursor-pointer'
                                            onClick={() => onClickIcon("/explore/interviewer")}
                                        >
                                            Interview
                                        </Link>
                                    </li>
                                    <li className="link-dark">
                                        <Link
                                            to="/explore/mentor"
                                            className='cursor-pointer'
                                            onClick={() => onClickIcon("/explore/mentor")}
                                        >
                                            Mentor Session
                                        </Link>
                                    </li>
                                    <li className="link-dark">
                                        <Link
                                            to="/explore/coach"
                                            className='cursor-pointer'
                                            onClick={() => onClickIcon("/explore/coach")}
                                        >
                                            Coach Session
                                        </Link>
                                    </li>
                                </>}
                                <li className="link-dark">
                                    <Link
                                        to="/explore/videos"
                                        className='cursor-pointer'
                                        onClick={() => onClickIcon("/explore/videos")}
                                    >
                                        Videos
                                    </Link>
                                </li>
                                <li className="link-dark">
                                    <Link
                                        to="/explore/short_course"
                                        className='cursor-pointer'
                                        onClick={() => onClickIcon("/explore/short_course")}
                                    >
                                        Short Course
                                    </Link>
                                </li>
                                <li className="link-dark">
                                    <Link
                                        to="/explore/certification"
                                        className='cursor-pointer'
                                        onClick={() => onClickIcon("/explore/certification")}
                                    >
                                        Certification
                                    </Link>
                                </li>
                                <li className="link-dark">
                                    <Link
                                        to="/resume_builder"
                                        className='cursor-pointer'
                                        onClick={() => onClickIcon("/resume_builder")}
                                    >
                                        Resume Builder
                                    </Link>
                                </li>

                            </ul>
                        </div>
                    </div>
                    <div>
                        <NavLink
                            className="navigation-container-nav-link"
                            to={"#"}
                            data-bs-toggle="collapse"
                            data-bs-target="#profileInfo"
                            aria-expanded={true}
                            onClick={toggleProfileDropdown}
                        >
                            <div className="navigation-layout-nav-link-container">

                                <div
                                    className="nav-link-image"
                                > <img alt="" src={ReadingBookActive} width={24} />
                                </div>
                                <h3 className="link-text nav-link-text">
                                    Learn
                                </h3>
                                <img
                                    className="my-auto ms-2"
                                    src={dropdown}
                                    height={12}
                                    alt=""
                                />
                            </div>
                        </NavLink>
                        <div
                            className={`${showProfileDropdown ? "show" : ""} collapse`}
                            id="profileInfo"
                        >
                            <ul className="btn-toggle-nav list-unstyled fw-normal pb-3 small ms-4">
                                <li className="link-dark">
                                    <Link
                                        to="/projects_overview"
                                        className='cursor-pointer'
                                        onClick={() => onClickIcon("/projects_overview")}
                                    >
                                        Projects
                                    </Link>
                                </li>
                                <li className="link-dark">
                                    <Link
                                        to="/assignment_overview"
                                        className='cursor-pointer'
                                        onClick={() => onClickIcon("/assignment_overview")}
                                    >
                                        Assignment
                                    </Link>
                                </li>
                                <li className="link-dark">
                                    <Link
                                        to="/training_overview"
                                        className='cursor-pointer'
                                        onClick={() => onClickIcon("/training_overview")}
                                    >
                                        Trainings
                                    </Link>
                                </li>
                                <li className="link-dark">
                                    <Link
                                        to="/instructor/overview"
                                        className='cursor-pointer'
                                        onClick={() => onClickIcon("/instructor/overview")}
                                    >
                                        Instructor Session
                                    </Link>
                                </li>
                                <li className="link-dark">
                                    <Link
                                        to="/certificate/overview"
                                        className='cursor-pointer'
                                        onClick={() => onClickIcon("/certificate/overview")}
                                    >
                                        Certificates
                                    </Link>
                                </li>

                            </ul>
                        </div>
                    </div>
                    <div>
                        <NavLink
                            className="navigation-container-nav-link"
                            to={"#"}
                            data-bs-toggle="collapse"
                            data-bs-target="#network"
                            aria-expanded={true}
                            onClick={toggleNetworkDropdown}
                        >
                            <div className="navigation-layout-nav-link-container">

                                <div
                                    className="nav-link-image"
                                > <img alt="" src={Network} width={24} />
                                </div>
                                <h3 className="link-text nav-link-text">
                                    Network
                                </h3>
                                <img
                                    className="my-auto ms-2"
                                    src={dropdown}
                                    height={12}
                                    alt=""
                                />
                            </div>
                        </NavLink>
                        <div
                            className={`${showNetworkDropdown ? "show" : ""} collapse`}
                            id="network"
                        >
                            <ul className="btn-toggle-nav list-unstyled fw-normal pb-3 small ms-4">
                                <li className="link-dark">
                                    <Link
                                        to="/survey"
                                        className='cursor-pointer'
                                        onClick={() => onClickIcon("/survey")}
                                    >
                                        Survey
                                    </Link>
                                </li>
                                <li className="link-dark">
                                    <Link
                                        to="/feedback/overview"
                                        className='cursor-pointer'
                                        onClick={() => onClickIcon("/feedback/overview")}
                                    >
                                        Feedback
                                    </Link>
                                </li>
                                <li className="link-dark">
                                    <Link
                                        to="/recommendations/overview"
                                        className='cursor-pointer'
                                        onClick={() => onClickIcon("/recommendations/overview")}
                                    >
                                        Recommendations
                                    </Link>
                                </li>
                                <li className="link-dark">
                                    <Link
                                        to="/connection/overview"
                                        className='cursor-pointer'
                                        onClick={() => onClickIcon("/connection/overview")}
                                    >
                                        Connection
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div>
                        <NavLink
                            className="navigation-container-nav-link"
                            to={"#"}
                            data-bs-toggle="collapse"
                            data-bs-target="#evaluate"
                            aria-expanded={true}
                            onClick={toggleEvaluateDropdown}
                        >
                            <div className="navigation-layout-nav-link-container">

                                <div
                                    className="nav-link-image"
                                > <img alt="" src={Evaluate} width={24} />
                                </div>
                                <h3 className="link-text nav-link-text">
                                    Evaluate
                                </h3>
                                <img
                                    className="my-auto ms-2"
                                    src={dropdown}
                                    height={12}
                                    alt=""
                                />
                            </div>
                        </NavLink>
                        <div
                            className={`${showEvaluateDropdown ? "show" : ""} collapse`}
                            id="evaluate"
                        >
                            <ul className="btn-toggle-nav list-unstyled fw-normal pb-3 small ms-4">
                                <li className="link-dark">
                                    <Link
                                        to="/test"
                                        className='cursor-pointer'
                                        onClick={() => onClickIcon("/test")}
                                    >
                                        Test
                                    </Link>
                                </li>
                                {tenant_id !== 'COMMAHBS' && <>
                                    <li className="link-dark">
                                        <Link
                                            to="/interview/overview"
                                            className='cursor-pointer'
                                            onClick={() => onClickIcon("/interview/overview")}
                                        >
                                            Interview
                                        </Link>
                                    </li>
                                    <li className="link-dark">
                                        <Link
                                            to="/mentor/overview"
                                            className='cursor-pointer'
                                            onClick={() => onClickIcon("/mentor/overview")}
                                        >
                                            Mentor Session
                                        </Link>
                                    </li>
                                    <li className="link-dark">
                                        <Link
                                            to="/coach/overview"
                                            className='cursor-pointer'
                                            onClick={() => onClickIcon("/coach/overview")}
                                        >
                                            Coach Session
                                        </Link>
                                    </li>
                                    <li className="link-dark">
                                        <Link
                                            to="/resume_interview"
                                            onClick={() => { localStorage.setItem("guest_user", false); onClickIcon("/resume_interview") }}
                                        >
                                            Resume Interview

                                        </Link>
                                    </li>
                                    <li className="link-dark">
                                        <Link
                                            to="/mock_interview"
                                            onClick={() => { localStorage.setItem("guest_user", false); onClickIcon("/mock_interview") }}
                                        >
                                            Mock Interview

                                        </Link>
                                    </li>
                                </>}
                            </ul>
                        </div>
                    </div>
                    {tenant_id !== 'COMMAHBS' && <div>
                        <NavLink
                            className="navigation-container-nav-link"
                            to={"#"}
                            data-bs-toggle="collapse"
                            // data-bs-target="#evaluate"
                            aria-expanded={true}
                        // onClick={toggleEvaluateDropdown}
                        >
                            <div className="navigation-layout-nav-link-container" onClick={() => onClickIcon("/jobs_overview")}>
                                <div
                                    className="nav-link-image"
                                > <img alt="" src={Job} width={24} />
                                </div>
                                <h3 className="link-text nav-link-text">
                                    Jobs
                                </h3>
                            </div>
                        </NavLink>
                    </div>}
                    <div>
                        <NavLink
                            className="navigation-container-nav-link"
                            to={"#"}
                            data-bs-toggle="collapse"
                            aria-expanded={true}
                        >
                            <div className="navigation-layout-nav-link-container">
                                <div
                                    className="nav-link-image"
                                > <img alt="" src={manager} width={24} />
                                </div>
                                <h3 className="link-text nav-link-text">
                                    Profile Score
                                </h3>
                                <span className="text-primary fs-10 fw-semibold ms-2">
                                    {candidateRankCardData?.profile_score || 0}
                                </span>
                            </div>
                        </NavLink>
                    </div>
                    <div>
                        <NavLink
                            className="navigation-container-nav-link"
                            to={"#"}
                            data-bs-toggle="collapse"
                            aria-expanded={true}
                        >
                            <div className="navigation-layout-nav-link-container" onClick={() => onClickIcon("/token")}>
                                <div
                                    className="nav-link-image"
                                > <img alt="" src={coin} width={24} />
                                </div>
                                <h3 className="link-text nav-link-text">
                                    Tokens
                                </h3>
                                <span className="text-primary fs-10 fw-semibold ms-2">
                                    {getTokenTransactionsData?.tokens_remaining || 0}
                                </span>
                            </div>
                        </NavLink>
                    </div>
                    <div>
                        <NavLink
                            className="navigation-container-nav-link"
                            to={"#"}
                            data-bs-toggle="collapse"
                            aria-expanded={true}
                        >
                            <div className="navigation-layout-nav-link-container" onClick={() => {
                                setShow(false)
                                myPromise.then(() => {
                                    setLoader(true);
                                    html2canvas(document.body).then(function (canvas) {
                                        const base64Canvas = canvas
                                            .toDataURL("image/jpeg")
                                            .split("base64,")[1];
                                        dispatch(
                                            getFileUploadURL({
                                                uploads: [
                                                    {
                                                        content: base64Canvas,
                                                        filename: "issue-image.jpg",
                                                        tag: "projects",
                                                        type: "image",
                                                    },
                                                ],
                                            })
                                        ).then((response) => {
                                            let path = location.pathname;
                                            dispatch(
                                                setImageAndUrl({
                                                    image: response.data.payload[0],
                                                    location: path,
                                                })
                                            ).then(() => navigate("/report_issue"));
                                        });
                                    });
                                })
                            }}>
                                <div
                                    className="nav-link-image"
                                > <img
                                        className="cursor-pointer"
                                        src={reportImage}
                                        height={22}
                                        alt="report"
                                    />
                                </div>
                            </div>
                        </NavLink>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default VerticalHeader