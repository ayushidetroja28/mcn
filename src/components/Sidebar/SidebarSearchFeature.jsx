import React, { useEffect } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  CustomerFeedbackActive,
  CustomerFeedbackInActive,
  DashboardActive,
  DashboardInActive,
  FeedbackActive,
  FeedbackInActive,
} from "../../assets";
import "./Sidebar.styles.scss";
import interview from "../../assets/images/survey/interview-active.png";
import interviewInactive from "../../assets/images/survey/interview-inactive.png";
import coaching from "../../assets/images/survey/coaching-active.png";
import coachingInactive from "../../assets/images/survey/coaching-inactive.png";
import mentoring from "../../assets/images/survey/mentoring-active.png";
import mentoringInactive from "../../assets/images/survey/mentoring-inactive.png";
import projects from "../../assets/images/survey/projects-active.png";
import projectsInactive from "../../assets/images/survey/projects-inactive.png";
import assignment from "../../assets/images/survey/assignments-active.png";
import assignmentInactive from "../../assets/images/survey/assignments-inactive.png";
import trainingsActive from "../../assets/images/survey/trainings-active.png";
import trainingsInactive from "../../assets/images/survey/trainings-inactive.png";
import tests from "../../assets/images/survey/tests-active.png";
import testsInactive from "../../assets/images/survey/tests-inactive.png";
import { useSelector } from "react-redux";
import ReactReadMoreReadLess from "react-read-more-read-less";


const SidebarSearchFeature = ({ setShow }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { randomQuoteData } = useSelector((state) => state.auth);

  const navArray = [
    {
      name: "Training",
      to: location.search ? `/search/trainings${location.search}` : "/search/trainings",
      active: trainingsActive,
      inActive: trainingsInactive,
    },
    {
      name: "Interview",
      to: location.search ? `/search/interviewer${location.search}` : "/search/interviewer",
      active: interview,
      inActive: interviewInactive,
    },
    {
      name: "Test",
      to: location.search ? `/search/tests${location.search}` : "/search/tests",
      active: tests,
      inActive: testsInactive,
    },
    {
      name: "Coach",
      to: location.search ? `/search/coach${location.search}` : "/search/coach",
      active: coaching,
      inActive: coachingInactive,
    },
    {
      name: "Mentor",
      to: location.search ? `/search/mentor${location.search}` : "/search/mentor",
      active: mentoring,
      inActive: mentoringInactive,
    },
    {
      name: "Project",
      to: location.search ? `/search/projects${location.search}` : "/search/projects",
      active: projects,
      inActive: projectsInactive,
    },
    {
      name: "Assignment",
      to: location.search ? `/search/assignments${location.search}` : "/search/assignments",
      active: assignment,
      inActive: assignmentInactive,
    },
  ];

  return (
    <>
      <aside className="sidebar" id="sidebarMenu">
        <div className="side sidenav">
          <h5 className="your-profile mt-3">Search</h5>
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
                      {link.to.startsWith(location.pathname)
                        ? <img alt="" src={link.active} height={20} />
                        : <img alt="" src={link.inActive} height={20} />}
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
                charLimit={50}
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

export default SidebarSearchFeature;
