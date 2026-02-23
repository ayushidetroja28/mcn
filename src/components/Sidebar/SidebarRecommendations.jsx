import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  DashboardActive,
  DashboardInActive,
  GiveRecActive,
  GiveRecDeActive,
  YourRecActive,
  YourRecDeActive
} from "../../assets";
import "./Sidebar.styles.scss";
import { useSelector } from "react-redux";
import ReactReadMoreReadLess from "react-read-more-read-less";


const SidebarRecommendations = ({ setShow }) => {
  const location = useLocation();
  const { randomQuoteData } = useSelector((state) => state.auth);

  const navArray = [
    {
      name: "Overview",
      to: "/recommendations/overview",
      active: DashboardActive,
      inActive: DashboardInActive,
    },
    {
      name: "Your Recommendations",
      to: "/recommendations/your",
      active: YourRecActive,
      inActive: YourRecDeActive,
    },
    {
      name: "Give Recommendations",
      to: "/recommendations/give",
      active: GiveRecActive,
      inActive: GiveRecDeActive,
    },
  ];


  return (
    <>
      <aside className="sidebar" id="sidebarMenu">
        <div className="side sidenav">
          <h5 className="your-profile mt-3">Recommendations</h5>
          <div className="Path-2"></div>

          <div>
            {navArray.map((link) => {
              return (
                <NavLink
                  className="navigation-container-nav-link"
                  to={link.to}
                  key={link.to}
                  onClick={() => setShow && setShow(false)}
                >
                  <div className="navigation-layout-nav-link-container">

                    <div
                      className="nav-link-image"
                    >
                      {location.pathname.startsWith(link.to)
                        ? <img alt="" src={link.active} />
                        : <img alt="" src={link.inActive} />}
                    </div>
                    <h3 className="link-text nav-link-text">
                      {link.name}
                    </h3>
                  </div>
                </NavLink>
              );
            })}
          </div>
        </div>

        <div className="nav-bottom">
          <div className="ps-4 d-flex flex-column fixed-bottom">
            <p className="fs-14 fw-semibold text-dark">
              <ReactReadMoreReadLess
                charLimit={100}
                readMoreClassName="text-primary"
                readLessClassName="text-primary"
                readMoreText={"Read more"}
                readLessText={"Read less"}
              >
                {randomQuoteData?.quote?.quote || "Hard work will pay off later, laziness pays off now"}
              </ReactReadMoreReadLess>
            </p>
            <span className="fs-12 fw-bold text-secondary">- {randomQuoteData?.quote?.author || "Adam Smith"}</span>
          </div>
        </div>
      </aside>
    </>
  );
};

export default SidebarRecommendations;
