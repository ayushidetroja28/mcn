import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Progress } from "rsuite";
import iconprofileinfo from "../../assets/images/icons/profileinfo.png";
import iconmcn from "../../assets/images/icons/mcnicon.png";
import iconjobprofile from "../../assets/images/icons/jobprofile.png";
import iconprofileinfo_active from "../../assets/images/icons/profileinfo_active.svg";
import iconmcn_active from "../../assets/images/icons/mcnicon_active.svg";
import iconjobprofile_active from "../../assets/images/icons/jobprofile-active.svg";

import "./Sidebar.styles.scss";
import { navPaths } from "../../constants/paths";
import { toast } from "react-toastify";

export const ResumeSidebar = ({ data, setShow }) => {
  const [showProfileDropdown, setShowProfileDropdown] = useState(true);
  const [showMcnDropdown, setShowMcnDropdown] = useState(false);
  const [showAwardsDropdown, setShowAwardsDropdown] = useState(false);
  const [showJobsDropdown, setShowJobsDropdown] = useState(false);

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
    setShow && setShow(false);
  };

  const toggleAwardsDropdown = () => {
    setShowAwardsDropdown(true);
  };

  const profileviewUrl = [
    // navPaths.PERSONAL_INFO_MAIN2,
    navPaths.PERSONAL_INFO_EDIT_resume,

    navPaths.TECHNICAL_SKILLS_MAIN,
    navPaths.TECHNICAL_SKILLS_EDIT,

    navPaths.SOFT_SKILLS_MAIN,
    navPaths.SOFT_SKILLS_EDIT,

    navPaths.EXPERIENCE_MAIN_resume,
    navPaths.EXPERIENCE_EDIT,
    navPaths.EXPERIENCE_EDIT_PARAMS,
    navPaths.EXPERIENCE_VIEW,
    navPaths.EXPERIENCE_LIST,
    navPaths.EXPERIENCE_ADD,
    navPaths.EXPERIENCE_ASK,
    navPaths.EXPERIENCE_RECORD,

    navPaths.AWARDS_MAIN,

    navPaths.EDUCATION_MAIN_resume,
    navPaths.EDUCATION_EDIT_resume,
    navPaths.EDUCATION_RECORD_resume,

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

  const onClickTechSkill = () => {
    setShow && setShow(false);
    if (!data?.domain) {
      toast.info("Need to complete Personal Info!");
    }
  };

  return (
    <aside className="sidebar" id="sidebarMenu">
      <div className="side">
        <h5 className="mt-3 your-profile">Resume Builder</h5>
        <div className="ms-4 mt-3">
          <div className="circle-progress-div-profile">
            <Progress.Circle
              percent={data?.complete_percentage || 0}
              strokeColor="#1f6bd9"
              showInfo={false}
              strokeWidth={4}
            />
            <div className="rating-info">
              <h4>{data?.complete_percentage || 0}%</h4>
              <p className="mt-1">Just Great</p>
            </div>
          </div>
        </div>
        <div className="side-hr"> </div>
        <div className="sidebar-div">
          <ul className="nav nav-pills flex-column mb-auto">
            <li className="nav-item">
              <div
                className={`${showProfileDropdown ? "show" : ""} collapse`}
                id="profileInfo"
              >
                <ul className="btn-toggle-nav list-unstyled fw-normal pb-3 small">
                  <li className="link-dark">
                    <Link
                      to={navPaths.PERSONAL_INFO_EDIT_resume}
                      className={menuActive(navPaths.PERSONAL_INFO_EDIT_resume)}
                      onClick={() => setShow && setShow(false)}
                    >
                      Personal Info
                    </Link>
                  </li>
                  <li className="link-dark">
                    <Link
                      to={navPaths.EXPERIENCE_MAIN_resume}
                      className={menuActive(navPaths.EXPERIENCE_MAIN_resume)}
                      onClick={() => setShow && setShow(false)}
                    >
                      Experience
                    </Link>
                  </li>
                  <li className="link-dark">
                    <Link
                      to={navPaths.EDUCATION_MAIN_resume}
                      className={menuActive(navPaths.EDUCATION_MAIN_resume)}
                      onClick={() => setShow && setShow(false)}
                    >
                      Education
                    </Link>
                  </li>
                  <li className="link-dark">
                    <Link
                      to={data?.domain ? navPaths.TECHNICAL_SKILLS_MAIN : "#"}
                      className={menuActive(navPaths.TECHNICAL_SKILLS_MAIN)}
                      onClick={() => onClickTechSkill()}
                    >
                      Technical Skills
                    </Link>
                  </li>
                  <li className="link-dark">
                    <Link
                      to={navPaths.SOFT_SKILLS_MAIN}
                      className={menuActive(navPaths.SOFT_SKILLS_MAIN)}
                      onClick={() => setShow && setShow(false)}
                    >
                      Soft Skills
                    </Link>
                  </li>
                  <li className="link-dark">
                    <Link
                      to={"/mcn/projects"}
                      className={menuActive("/mcn/projects")}
                      onClick={() => setShow && setShow(false)}
                    >
                      Projects
                    </Link>
                  </li>
                  <li className="link-dark">
                    <Link
                      to={"/mcn/projects"}
                      className={menuActive("/mcn/projects")}
                      onClick={() => setShow && setShow(false)}
                    >
                      Summary
                    </Link>
                  </li>
                  <li className="link-dark">
                    <Link
                      to={"/mcn/projects"}
                      className={menuActive("/mcn/projects")}
                      onClick={() => setShow && setShow(false)}
                    >
                      Other Info
                    </Link>
                  </li>
                </ul>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </aside>
  );
};

export default ResumeSidebar;
