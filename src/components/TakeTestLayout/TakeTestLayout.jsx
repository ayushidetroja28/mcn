import { useSelector } from "react-redux";
import { Outlet, useLocation } from "react-router-dom";
import upload from "../../assets/images/person.svg";
import buildingImage from "../../assets/images/survey/building@3x.png";
import arrowRight from "../../assets/images/survey/right-arrow-blue.png";
import settingsImage from "../../assets/images/survey/settings-1-copy@3x.png";
import dateImage from "../../assets/images/survey/shape-copy-14@3x.png";
import "../../common/fonts.css";
import TestHeader from "../Header/TestHeader";
import "../NavigationLayout/NavigationLayout.scss";
import "../TakeSurveyLayout/TakeSurveyLayout.css";
import WindowEventHandler from "../TestPlayer/WindowEventHandler";
import "./TakeTestLayout.css";
import ReactReadMoreReadLess from "react-read-more-read-less";

export default function TakeTestLayout(props) {
  let path = useLocation();
  const { profile } = useSelector((state) => state.test);
  const { randomQuoteData } = useSelector((state) => state.auth);

  const {
    test_session_id,
  } = useSelector((state) => state.test);

  return (
    <div
      className={`navigation-layout-container navigation-layout-test-container ${path.pathname.split("/").includes("start_skill_test") ||
        path.pathname.split("/").includes("review")
        ? "disable-navigation-for-test"
        : ""
        }`}
    >
      <TestHeader
        setLinkClicked={props.setLinkClicked}
        linkClicked={props.linkClicked}
        navOpen1={props.navOpen1}
        navOpen2={props.navOpen2}
        navOpen3={props.navOpen3}
        navOpen4={props.navOpen4}
        navOpen5={props.navOpen5}
        navOpen6={props.navOpen6}
        navOpen7={props.navOpen7}
        navOpen8={props.navOpen8}
        navOpen9={props.navOpen9}
        navOpen10={props.navOpen10}
        setNavOpen1={props.setNavOpen1}
        setNavOpen2={props.setNavOpen2}
        setNavOpen3={props.setNavOpen3}
        setNavOpen4={props.setNavOpen4}
        setNavOpen5={props.setNavOpen5}
        setNavOpen6={props.setNavOpen6}
        setNavOpen7={props.setNavOpen7}
        setNavOpen8={props.setNavOpen8}
        setNavOpen9={props.setNavOpen9}
        setNavOpen10={props.setNavOpen10}
        handleStopProctoring={props.handleStopProctoring}
        testAttemptId={props.testAttemptId}
        hashedTestAttemptId={props.hashedTestAttemptId}
      />
      <div className="navigation-layout-content-container navigation-layout-collapsable-content-container">
        <a
          className="take-test-sidebar-button"
          data-bs-toggle="offcanvas"
          href="#offcanvasExample"
          role="button"
          aria-controls="offcanvasExample"
        >
          <img
            className="take-test-layout-menu-image"
            src={arrowRight}
            alt="menu"
          />
        </a>
        <div
          className="offcanvas offcanvas-start"
          tabIndex="-1"
          id="offcanvasExample"
          aria-labelledby="offcanvasExampleLabel"
        >
          <div className="offcanvas-header">
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="offcanvas"
              aria-label="Close"
            ></button>
          </div>
          <div className="offcanvas-body">
            <div className="navigation-layout-sidebar-container take-test-layout-sidebar-container">
              <div className="take-survey-upper-container take-test-layout-container">
                <div>
                  <div className="sidebar-header-container">
                    <div className="take-survey-user-details-container">
                      <img
                        id='profile_photo'
                        className="take-survey-user-image"
                        src={profile?.profile_photo || upload}
                        alt="avatar"
                      />
                      <h1 id='user_name' className="header-4 take-survey-user-details-username">
                        {profile?.first_name} {profile?.last_name}
                      </h1>
                      <p id='designation' className="text-3 take-survey-user-details-designation">
                        {profile?.designation}
                      </p>
                    </div>
                    <div className="take-survey-layout-divider"></div>
                  </div>
                </div>
                <div className="take-survey-layout-user-additional-details-container">
                  <div className="take-survey-layout-user-company-details">
                    <div className="take-survey-layout-image-container">
                      <img
                        className="take-survey-company-image"
                        src={buildingImage}
                        alt=""
                      />
                    </div>
                    <div className="take-survey-company-wrapper">
                      <p className="text-very-tiny-bold take-survey-company-text">
                        Company
                      </p>
                      <p id='company_value' className="header-6 take-survey-company-name">
                        {profile?.company}
                      </p>
                    </div>
                  </div>
                  <div className="take-survey-layout-user-company-details">
                    <div className="take-survey-layout-image-container">
                      <img
                        className="take-survey-company-image"
                        src={dateImage}
                        alt=""
                      />
                    </div>
                    <div className="take-survey-company-wrapper">
                      <p className="text-very-tiny-bold take-survey-company-text">
                        Work Experience
                      </p>
                      <p id='total_exp' className="header-6 take-survey-company-name">
                        2 years
                      </p>
                    </div>
                  </div>
                  <div className="take-survey-layout-user-company-details">
                    <div className="take-survey-layout-image-container">
                      <img
                        className="take-survey-company-image"
                        src={settingsImage}
                        alt=""
                      />
                    </div>
                    <div className="take-survey-company-wrapper">
                      <p className="text-very-tiny-bold take-survey-company-text test-result-company-text">
                        Skills
                      </p>
                      <div className="take-survey-skills-container">
                        {/* <div className="take-survey-skill-wrapper text-3">
                          Photoshop
                        </div> */}
                        {profile?.skills?.map((skill, index) => {
                          return (
                            <div
                              className="take-survey-skill-wrapper text-3"
                              key={index}
                              id={`skill_${skill?.name}`}
                            >
                              {skill?.name || ""}
                            </div>
                          );
                        })}
                        {/* <div className="take-survey-skill-wrapper text-3">
                          Wireframe
                        </div>
                        <div className="take-survey-skill-wrapper text-3">
                          Prototype
                        </div>
                        <div className="take-survey-skill-wrapper text-3">
                          Illustrator
                        </div>
                        <div className="take-survey-skill-wrapper text-3">
                          Low fidelity wireframe
                        </div>
                        <div className="take-survey-skill-wrapper text-3">
                          User Experience Design
                        </div> */}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="navigation-quote-container">
                <p className="text-2 navigation-quote navigation-quote-1">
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
                <p className="text-extra navigation-quote navigation-quote-2">
                  - {randomQuoteData?.quote?.author || "Adam Smith"}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="navigation-layout-outlet">
          <Outlet />
        </div>
        <WindowEventHandler id={test_session_id} type={'test'} setStatus={props?.setStatus} />
      </div>
    </div>
  );
}
