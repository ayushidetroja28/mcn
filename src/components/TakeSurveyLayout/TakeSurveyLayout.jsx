import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Outlet } from "react-router-dom";
import { Header } from "..";
import avatar from "../../assets/images/avatar1.jpg";
import upload from "../../assets/images/person.svg";
import buildingImage from "../../assets/images/survey/building@3x.png";
import arrowRight from "../../assets/images/survey/right-arrow-blue.png";
import settingsImage from "../../assets/images/survey/settings-1-copy@3x.png";
import dateImage from "../../assets/images/survey/shape-copy-14@3x.png";
import "../../common/fonts.css";
import { getUserProfile } from "../../services/slices/surveySlice";
import ReactReadMoreReadLess from "react-read-more-read-less";
import "../NavigationLayout/NavigationLayout.scss";
import "./TakeSurveyLayout.css";

export default function TakeSurveyLayout(props) {
  const { profile } = useSelector((state) => state.survey);
  const { randomQuoteData } = useSelector((state) => state.auth);

  const dispatch = useDispatch();
  const returnOutlet = () => {
    return (
      <div
        className={`navigation-layout-outlet navigation-layout-${props.page}-outlet`}
      >
        <Outlet />
      </div>
    );
  };

  useEffect(() => {
    dispatch(getUserProfile());
  }, [dispatch]);

  return (
    <div
      className={`navigation-layout-container navigation-layout-test-container`}
    >
      <Header />
      <div className="navigation-layout-content-container-standard">
        <div className="navigation-layout-sidebar-container">
          <div className="take-survey-upper-container take-test-layout-container">
            <div>
              <div className="sidebar-header-container">
                <div className="take-survey-user-details-container">
                  <img
                    className="take-survey-user-image"
                    src={profile?.profile_photo || upload}
                    alt="avatar"
                  />
                  <h1 className="header-4 take-survey-user-details-username">
                    {profile?.first_name} {profile?.last_name}
                  </h1>
                  <p className="text-3 take-survey-user-details-designation">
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
                  <p className="header-6 take-survey-company-name">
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
                  <p className="header-6 take-survey-company-name">
                    {profile?.relevant_experience
                      ? profile?.relevant_experience
                      : 0}{" "}
                    years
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
                    {profile?.skills?.map((skill, index) => {
                      return (
                        <div
                          className="take-survey-skill-wrapper text-3"
                          key={index}
                        >
                          {skill?.name}
                        </div>
                      );
                    })}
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

        <div className="navigation-layout-content-container navigation-layout-collapsable-content-container take-survey-layout-collapsable-content-container">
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
              <div className="navigation-layout-sidebar-container take-survey-sidebar-container">
                <div className="take-survey-upper-container take-test-layout-container">
                  <div>
                    <div className="sidebar-header-container">
                      <div className="take-survey-user-details-container">
                        <img
                          className="take-survey-user-image"
                          src={profile?.profile_photo || avatar}
                          alt="avatar"
                        />
                        <h1 className="header-4 take-survey-user-details-username">
                          {profile?.first_name} {profile?.last_name}
                        </h1>
                        <p className="text-3 take-survey-user-details-designation">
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
                        <p className="header-6 take-survey-company-name">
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
                        <p className="header-6 take-survey-company-name">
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
                          {(profile?.skills || [])?.map((skill, index) => {
                            return (
                              <div
                                className="take-survey-skill-wrapper text-3"
                                key={index}
                              >
                                {skill?.name}
                              </div>
                            );
                          })}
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
          </div>
        </div>
        {returnOutlet()}
      </div>
    </div>
  );
}
