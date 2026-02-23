import { useSelector } from "react-redux";
import { NavLink, useLocation } from "react-router-dom";
import { DashboardActive, DashboardInActive, PastActive } from "../../assets";
import confirmed from "../../assets/images/icons/confirmed.png";
import ReactReadMoreReadLess from "react-read-more-read-less";

import "./Sidebar.styles.scss";

const SidebarInterview = ({ data, setShow }) => {

  const location = useLocation();
  const { randomQuoteData } = useSelector((state) => state.auth);

  const navArray = [
    {
      name: data?.side_nav?.[0]?.name || "Meeting",
      to: data?.side_nav?.[0]?.to || "/instructor/overview",
      active: DashboardActive,
      inActive: DashboardInActive,
    },
    {
      name: data?.side_nav?.[1]?.name || "Schedule Meeting",
      to: data?.side_nav?.[1]?.to || "/instructor/schedule",
      active: DashboardActive,
      inActive: DashboardInActive,
    },
    {
      name: data?.side_nav?.[2]?.name || "Past Meeting",
      to: data?.side_nav?.[2]?.to || "/instructor/past",
      active: PastActive,
      inActive: confirmed,
    },
  ];
  const navArray2 = [
    {
      name: data?.side_nav?.[0]?.name || "Meeting",
      to: data?.side_nav?.[0]?.to || "/instructor/overview",
      active: DashboardActive,
      inActive: DashboardInActive,
    },
    {
      name: data?.side_nav?.[1]?.name || "Schedule Meeting",
      to: data?.side_nav?.[1]?.to || "/instructor/schedule",
      active: DashboardActive,
      inActive: DashboardInActive,
    }
  ];

  return (
    <>
      <aside className="sidebar" id="sidebarMenu">
        <div className="side sidenav">
          <h5 className="your-profile mt-3">{data?.nav_head || "Instructor Meeting"}</h5>
          <div className="Path-2"></div>

          <div>
            {data?.nav_head ? navArray.map((link) => {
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
            }) : navArray2.map((link) => {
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

export default SidebarInterview;
