import React, { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

import { navPaths } from "../../constants/paths";
import "./Sidebar.styles.scss";

export const TenantCoordinatorSidebar = ({ setShow }) => {
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [navArray, setNavArray] = useState([
    {
      name: "Personal Info",
      to: "/professional/personalInfo",
    }])
  const location = useLocation();
  const pathName = location?.pathname;

  const profileviewUrl = [
    "/professional/personalInfo",
    "/professional/activity",

  ];

  useEffect(() => {
    if (
      profileviewUrl.includes(location?.pathname) ||
      pathName.includes(navPaths.PROFESSIONAL_EXPERIENCE_EDIT)
    ) {
      setShowProfileDropdown(true);
    }
  }, []);

  useEffect(() => {
    window.location.pathname.includes('activity') ? setNavArray([{
      name: "Activity",
      to: "/professional/activity",
    }]) : setNavArray([
      {
        name: "Personal Info",
        to: "/professional/personalInfo",
      }])
  }, [window.location.pathname])


  return (
    <aside className="sidebar" id="sidebarMenu">
      <div className="side">
        <h5 className="mt-3 your-profile">Tenant Coordinator</h5>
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

export default TenantCoordinatorSidebar;
