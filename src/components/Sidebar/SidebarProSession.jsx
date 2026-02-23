import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import { CancelActive, DashboardActive, DashboardInActive, PastActive } from "../../assets";
import cancelled from "../../assets/images/icons/cancelled.png";
import confirmed from "../../assets/images/icons/confirmed.png";
import "./Sidebar.styles.scss";
import { useSelector } from "react-redux";
import ReactReadMoreReadLess from "react-read-more-read-less";


const SidebarProSession = ({ data, setShow }) => {

  const location = useLocation();
  const { randomQuoteData } = useSelector((state) => state.auth);

  const navArray = location.pathname.includes("cep") ? [
    {
      name: "CEP",
      to: "/pro/interview/cep",
      active: DashboardActive,
      inActive: DashboardInActive,
    }] : data?.side_nav?.length === 5 ? [
      {
        name: data?.side_nav?.[0]?.name || "Question Bank",
        to: data?.side_nav?.[0]?.to || "/pro/interview/question-bank",
        active: DashboardActive,
        inActive: DashboardInActive,
      },
      {
        name: data?.side_nav?.[1]?.name || "Overview",
        to: data?.side_nav?.[1]?.to || "/pro/interview/pending",
        active: DashboardActive,
        inActive: DashboardInActive,
      },
      {
        name: data?.side_nav?.[2]?.name || "Cancelled Interview",
        to: data?.side_nav?.[2]?.to || "/pro/interview/cancelled",
        active: CancelActive,
        inActive: cancelled,
      },
      {
        name: data?.side_nav?.[3]?.name || "Upcoming Interview",
        to: data?.side_nav?.[3]?.to || "/pro/interview/upcoming",
        active: PastActive,
        inActive: confirmed,
      },
      {
        name: data?.side_nav?.[4]?.name || "Past Interview",
        to: data?.side_nav?.[4]?.to || "/pro/interview/past",
        active: PastActive,
        inActive: confirmed,
      },
    ] : [
    {
      name: data?.side_nav?.[0]?.name || "Overview",
      to: data?.side_nav?.[0]?.to || "/pro/interview/pending",
      active: DashboardActive,
      inActive: DashboardInActive,
    },
    {
      name: data?.side_nav?.[1]?.name || "Cancelled Interview",
      to: data?.side_nav?.[1]?.to || "/pro/interview/cancelled",
      active: CancelActive,
      inActive: cancelled,
    },
    {
      name: data?.side_nav?.[2]?.name || "Upcoming Interview",
      to: data?.side_nav?.[2]?.to || "/pro/interview/upcoming",
      active: PastActive,
      inActive: confirmed,
    },
    {
      name: data?.side_nav?.[3]?.name || "Past Interview",
      to: data?.side_nav?.[3]?.to || "/pro/interview/past",
      active: PastActive,
      inActive: confirmed,
    },
  ];

  return (
    <>
      <aside className="sidebar" id="sidebarMenu">
        <div className="side sidenav">
          <h5 className="your-profile mt-3">{data?.nav_head || ""}</h5>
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

export default SidebarProSession;
