import { useSelector } from "react-redux";
import { NavLink, useLocation } from "react-router-dom";
import {
  CustomerFeedbackActive,
  CustomerFeedbackInActive,
  DashboardActive,
  DashboardInActive,
  FeedbackActive,
  FeedbackInActive,
} from "../../assets";
import ReactReadMoreReadLess from "react-read-more-read-less";

import "./Sidebar.styles.scss";

const SidebarFeedback = ({ setShow }) => {
  const location = useLocation();
  const { randomQuoteData } = useSelector((state) => state.auth);

  const navArray = [
    {
      name: "Overview",
      to: "/feedback/overview",
      active: DashboardActive,
      inActive: DashboardInActive,
    },
    {
      name: "Feedback for you",
      to: "/feedback/your",
      active: CustomerFeedbackActive,
      inActive: CustomerFeedbackInActive,
    },
    {
      name: "Give Feedback",
      to: "/feedback/give",
      active: FeedbackActive,
      inActive: FeedbackInActive,
    },
  ];

  return (
    <>
      <aside className="sidebar" id="sidebarMenu">
        <div className="side sidenav">
          <h5 className="your-profile mt-3">Feedback</h5>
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

export default SidebarFeedback;
