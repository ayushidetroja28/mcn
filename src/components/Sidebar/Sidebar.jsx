import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Progress } from "rsuite";
import iconprofileinfo from "../../assets/images/icons/profileinfo.png";
import iconmcn from "../../assets/images/icons/mcnicon.png";
import iconjobprofile from "../../assets/images/icons/jobprofile.png";
import iconprofileinfo_active from "../../assets/images/icons/profileinfo_active.svg";
import iconmcn_active from "../../assets/images/icons/mcnicon_active.svg";
import iconjobprofile_active from "../../assets/images/icons/jobprofile-active.svg";
import * as Icon from "react-feather";
import "./Sidebar.styles.scss";
import { navPaths } from "../../constants/paths";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import { CHECK_MARK } from "../../assets";
import ExitModal from "../Modal/ExitModal";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBriefcase, faCoffee, faGraduationCap, faHandshake, faHeart, faTools, faUser } from '@fortawesome/free-solid-svg-icons';

export const Sidebar = ({ data, setShow }) => {
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showMcnDropdown, setShowMcnDropdown] = useState(false);
  const [showAwardsDropdown, setShowAwardsDropdown] = useState(false);
  const [showJobsDropdown, setShowJobsDropdown] = useState(false);
  const { response } = useSelector((state) => state?.personalInfo?.data);

  const location = useLocation();
  const pathName = location?.pathname;

  const toggleProfileDropdown = () => {
    setShowProfileDropdown(!showProfileDropdown);
    setShowMcnDropdown(false);
    setShowJobsDropdown(false);
  };

  const toggleMcnDropdown = () => {
    setShowMcnDropdown(!showMcnDropdown);
    setShowProfileDropdown(false);
    setShowJobsDropdown(false);
  };

  const toggleJobDropdown = () => {
    setShowJobsDropdown(!showJobsDropdown);
    setShowProfileDropdown(false);
    setShowMcnDropdown(false);
    setShow && setShow(false)
  };

  const toggleAwardsDropdown = () => {
    setShowAwardsDropdown(!showAwardsDropdown);
  };

  const profileviewUrl = [
    navPaths.PERSONAL_INFO_MAIN,
    navPaths.PERSONAL_INFO_EDIT,
    navPaths.PERSONAL_INFO_AFTER,
    navPaths.PERSONAL_INFO_ALL,
    navPaths.PERSONAL_INFO_PROFILE,

    navPaths.TECHNICAL_SKILLS_MAIN,
    navPaths.TECHNICAL_SKILLS_EDIT,

    navPaths.SOFT_SKILLS_MAIN,
    navPaths.SOFT_SKILLS_EDIT,

    navPaths.EXPERIENCE_MAIN,
    navPaths.EXPERIENCE_EDIT,
    navPaths.EXPERIENCE_EDIT_PARAMS,
    navPaths.EXPERIENCE_VIEW,
    navPaths.EXPERIENCE_LIST,
    navPaths.EXPERIENCE_ADD,
    navPaths.EXPERIENCE_ASK,
    navPaths.EXPERIENCE_RECORD,

    navPaths.AWARDS_MAIN,

    navPaths.EDUCATION_MAIN,
    navPaths.EDUCATION_EDIT,
    navPaths.EDUCATION_RECORD,

    navPaths.SOCIAL_LINSK_MAIN,
    navPaths.SOCIAL_LINSK_EDIT,
  ];

  const mcnUrls = [
    "/mcn/overview",
    "/mcn/trainings",
    "/mcn/tests",
    "/mcn/interviews",
    "/mcn/projects",
    "/mcn/feedback",
    "/mcn/assignments",
    "/mcn/recommendations",
  ];

  const menuActive = (link) => {
    return location?.pathname.includes(link) ? "active" : "";
  };

  useEffect(() => {
    if (
      profileviewUrl.includes(location?.pathname) ||
      pathName.includes(navPaths.EXPERIENCE_EDIT)
    ) {
      setShowProfileDropdown(true);
    } else if (mcnUrls.includes(location?.pathname)) {
      setShowMcnDropdown(true);
    }

    if (
      pathName === navPaths.AWARDS_MAIN ||
      pathName === navPaths.PATENTS_MAIN
    ) {
      setShowAwardsDropdown(true);
    }
  }, []);

  const onClickTechSkill = (url) => {
    if (!data?.domain) {
      toast.info("Need to complete Personal Info!");
    } else {
      if (pathName.includes("add") || pathName.includes("edit")) {
        setNextURL(url);
        setModal(true);
      } else {
        setShow && setShow(false)
        navigate(url);
      }
    }
  }

  const [profileText, setProfileText] = useState("");
  useEffect(() => {
    if (data?.complete_percentage === 0) {
      setProfileText("Incomplete");
    } if (data?.complete_percentage > 0 && data?.complete_percentage <= 10) {
      setProfileText("Just Getting Started");
    } if (data?.complete_percentage > 10 && data?.complete_percentage <= 50) {
      setProfileText("Progressing Nicely");
    } if (data?.complete_percentage > 50 && data?.complete_percentage <= 99) {
      setProfileText("Almost There");
    } if (data?.complete_percentage === 100 || data?.complete_percentage > 100) {
      setProfileText("Complete");
    }
  }, [data])

  const navigate = useNavigate();
  const { getUserPaymentData } = useSelector((state) => state.profile);

  const startNavigate = (url) => {
    // if (getUserPaymentData?.no_of_free_days !== 9999) {
    //   if (getUserPaymentData?.days_on_platform > getUserPaymentData?.no_of_free_days) {
    //     navigate("/profileview/personalInfo");
    //     toast.error("Please upgrade your plan!")
    //   } else {
    //     nextActivity(url);
    //   }
    // } else {
    //   nextActivity(url);
    // }
    nextActivity(url);

  }

  const nextActivity = (url) => {
    if (url === '/profileview/personalInfo') {
      if (pathName.includes("add") || pathName.includes("edit") || pathName.includes("after")) {
        setNextURL(url);
        setModal(true);
      } else {
        setShow && setShow(false)
        navigate(url);
      }
    } else {
      if (pathName.includes("add") || pathName.includes("edit")) {
        setNextURL(url);
        setModal(true);
      } else {
        setShow && setShow(false)
        navigate(url);
      }

    }
  }

  const Indication = (data) => (data ? <img height={16} src={CHECK_MARK} className="me-1" /> : <div style={{ marginRight: "10px", visibility: "hidden" }}>p</div>)

  const [modal, setModal] = useState(false);
  const [nextURL, setNextURL] = useState("");
  const onClickYes = () => {
    setModal(false);
    navigate(nextURL);
  }

  return (
    <aside className="sidebar" id="sidebarMenu">
      {modal && <ExitModal modal={modal} setModal={setModal} onClickYes={onClickYes} />}
      <div className="side px-2">
        <h5 className="mt-3 your-profile">Your Profile</h5>
        <div className="mt-4 new-profile-circle-big">
          <div className="circle-progress-div-profile">
            <Progress.Circle
              id="sidebar_progress_circle"
              percent={(data?.complete_percentage || 0)}
              strokeColor="#1f6bd9"
              showInfo={false}
              strokeWidth={8}
            />
            <div className="rating-info">
              <h4 id="sidebar_complete_percentage">{data?.complete_percentage || 0}%</h4>
              <p id="sidebar_complete_text" className="mt-1">{profileText || ""}</p>
            </div>
          </div>
        </div>
        <div className="sidebar-div personal-info-sidebar mt-4">
          <ul className="menu-list">
            <li className="menu-item">
              <a id="sidebar_personal_info" className={`menu-link active`}
              >
                <FontAwesomeIcon icon={faUser} size="22" className="menu-icon" />
                <span className="menu-text">Profile Information</span>
              </a>
            </li>
          </ul>
          <div
            className={`${showProfileDropdown ? "show" : ""} collapse`}
            id="profileInfo"
          >
            <ul className="menu-list">
              <li className="menu-item">
                <a id="sidebar_personal_info" className={`menu-link ${menuActive(navPaths.PERSONAL_INFO_MAIN)}`}
                  onClick={() => startNavigate(navPaths.PERSONAL_INFO_MAIN)}>
                  <FontAwesomeIcon icon={faHeart} size="22" className="menu-icon" />
                  <span className="menu-text">Personal Information</span>
                  <span className={`menu-status ${response?.personal_details?.first_name ? 'completed' : ''}`}></span>
                </a>
              </li>
              <li className="menu-item">
                <a id="sidebar_soft_skills" className={`menu-link ${menuActive(navPaths.SOFT_SKILLS_MAIN)}`}
                  onClick={() => startNavigate(navPaths.SOFT_SKILLS_MAIN)}>
                  <FontAwesomeIcon icon={faTools} size="22" className="menu-icon" />
                  <span className="menu-text">Skills</span>
                  <span className={`menu-status ${response?.softskills?.softskills ? 'completed' : ''}`}></span>
                </a>
              </li>
              <li className="menu-item">
                <a id="sidebar_experience" className={`menu-link ${menuActive(navPaths.EXPERIENCE_MAIN)}`}
                  onClick={() => startNavigate(navPaths.EXPERIENCE_MAIN)}>
                  <FontAwesomeIcon icon={faBriefcase} size="22" className="menu-icon" />
                  <span className="menu-text">Experience</span>
                  <span className={`menu-status ${response?.experience_details?.work_details ? 'completed' : ''}`}></span>
                </a>
              </li>
              <li className="menu-item">
                <a id="sidebar_education" className={`menu-link ${menuActive(navPaths.EDUCATION_MAIN)}`}
                  onClick={() => startNavigate(navPaths.EDUCATION_MAIN)}>
                  <FontAwesomeIcon icon={faGraduationCap} size="22" className="menu-icon" />
                  <span className="menu-text">Education</span>
                  <span className={`menu-status ${response?.educational_details ? 'completed' : ''}`}></span>
                </a>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
