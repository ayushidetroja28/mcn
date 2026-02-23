import React from "react";
import { Link } from "react-router-dom";
import dashboard from "../../assets/images/icons/dashboard.png";
import test from "../../assets/images/icons/test.png";
import "./Sidebar.styles.scss";

const SidebarTest = () => {
  return (
    <>
      <aside className="sidebar" id="sidebarMenu">
        <div className="side">
          <h5 className="your-profile mt-3">Test</h5>
          <div className="Path-2"></div>

          <div className="sidebar-div">
            <ul className="nav nav-pills flex-column mb-auto">
              <li className="nav-item">
                <Link to={"/mentor/overview"} className="nav-link">
                  <img src={dashboard} /> Overview
                </Link>
              </li>
              <li className="nav-item">
                <Link to={"/mentor/upcominginterview"} className="nav-link">
                  <img src={test} /> Attempted Tests
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </aside>
    </>
  );
};

export default SidebarTest;
