import React, { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

import { navPaths } from "../../constants/paths";
import "./Sidebar.styles.scss";

export const ProfessionalSidebar = ({ setShow }) => {
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  const location = useLocation();
  const pathName = location?.pathname;

  const profileviewUrl = [
    navPaths.PROFESSIONAL_PERSONAL_INFO_MAIN,
    navPaths.PROFESSIONAL_PERSONAL_INFO_EDIT,

    navPaths.PROFESSIONAL_TECHNICAL_SKILLS_MAIN,
    navPaths.PROFESSIONAL_TECHNICAL_SKILLS_EDIT,

    navPaths.PROFESSIONAL_SOFT_SKILLS_MAIN,
    navPaths.PROFESSIONAL_SOFT_SKILLS_EDIT,

    navPaths.PROFESSIONAL_EXPERIENCE_MAIN,
    navPaths.PROFESSIONAL_EXPERIENCE_EDIT,
    navPaths.PROFESSIONAL_EXPERIENCE_EDIT_PARAMS,
    navPaths.PROFESSIONAL_EXPERIENCE_VIEW,
    navPaths.PROFESSIONAL_EXPERIENCE_LIST,
    navPaths.PROFESSIONAL_EXPERIENCE_ADD,
    navPaths.PROFESSIONAL_EXPERIENCE_RECORD,

    navPaths.PROFESSIONAL_TIME_SLOT_MAIN,
    navPaths.PROFESSIONAL_TIME_SLOT_EDIT,
    // navPaths.PROFESSIONAL_PENDING,
    // navPaths.PROFESSIONAL_UPCOMING,
    // navPaths.PROFESSIONAL_PAST,
  ];

  useEffect(() => {
    if (
      profileviewUrl.includes(location?.pathname) ||
      pathName.includes(navPaths.PROFESSIONAL_EXPERIENCE_EDIT)
    ) {
      setShowProfileDropdown(true);
    }
  }, []);

  const navArray = [
    {
      name: "Personal Info",
      to: "/professional/personalInfo",
    },
    {
      name: "Technical Skills",
      to: "/professional/technicalSkills",
    },
    {
      name: "Soft Skills",
      to: "/professional/softSkills",
    },
    {
      name: "Experience",
      to: "/professional/experience",
    },
    {
      name: "Time Slot",
      to: "/professional/timeSlot",
    },
  ];

  return (
    <aside className="sidebar" id="sidebarMenu">
      <div className="side">
        <h5 className="mt-3 your-profile">Profile Completion</h5>
        {/* <div className="circle-big mx-3">
          <div className="text">
            85%<div className="small">Just Great</div>
          </div>
          <svg>
            <circle className="bg" cx="57" cy="57" r="52"></circle>
            <circle className="progress" cx="57" cy="57" r="52"></circle>
          </svg>
        </div> */}
        <hr className="mx-3" />

        <div className="add-profile">
          {navArray.map((link) => {
            return (
              <NavLink
                className="navigation-container-nav-link"
                to={link.to}
                key={link.to}
                onClick={() => setShow && setShow(false)}
              >
                <div className="navigation-layout-nav-link-container">

                  <h3 className="link-text nav-link-text ms-4">
                    {link.name}
                  </h3>
                </div>
              </NavLink>
            );
          })}
        </div>
      </div>
    </aside>
  );
};

export default ProfessionalSidebar;
