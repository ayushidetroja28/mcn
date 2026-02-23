import { useEffect, useState } from "react";
import { Card } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { Progress } from "rsuite";
import { Header } from "..";
import { CloseIcon, Upload } from "../../assets";
import nextArrow from "../../assets/images/survey/next-arrow.png";
import arrowRight from "../../assets/images/survey/right-arrow-blue.png";
import "../../common/fonts.css";
import MatchCandidateFilter from "../../pages/Jobs/MatchCandidateFilter";
import { getCEPActions } from "../../services/slices/cepSlice";
import { postPersonalInfo } from "../../services/slices/personalInfoSlice";
import SessionHeader from "../Header/SessionHeader";
import { cepLayoutNotDoneProps } from "../Survey/utilities/surveyLayoutProps";
import "./NavigationLayout.scss";
import ReactReadMoreReadLess from "react-read-more-read-less";


export default function NavigationLayout(props) {
  let path = useLocation();
  const { randomQuoteData } = useSelector((state) => state.auth);

  const { tryYourSelf } = useSelector((state) => state.training);
  const { cepActionRes } = useSelector((state) => state.cep);
  const [navigationLink, setNavigationLink] = useState(props.links);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [popupData, setPopupData] = useState(null);
  const [visibleTopBar, setVisibleTopBar] = useState(false);
  const { candidateProfileData } = useSelector(
    (state) => state.auth
  );
  const returnOutlet = () => {
    return (
      <div
        id='scroll-container'
        className={`navigation-layout-outlet navigation-layout-${props.page}-outlet ${props.page === "cep" ? 'px-3' : ''}`}
      >
        <Outlet />
      </div>
    );
  };

  useEffect(() => {
    if (props.page === "cep") {
      dispatch(getCEPActions())
    }
  }, [props.page])

  useEffect(() => {
    if (props.page === "cep") {
      if (cepActionRes?.cep === "done") {
        setNavigationLink(props?.links)
      } else {
        setNavigationLink(cepLayoutNotDoneProps)
      }
    } else {
      setNavigationLink(props?.links)
    }

  }, [props.page, cepActionRes])

  useEffect(() => {
    if (path.pathname.startsWith("/cep_overview_details/")) {
      console.log("---path------", path);
      dispatch(postPersonalInfo()).then((res) => {
        let data = res?.payload?.response;
        if (data?.softskills?.softskills === null || data?.technical_skills?.skill === null) {
          setPopupData({
            title: "Just a few minutes to go!",
            text: "ADD SKILLS",
            url: "/profileview/softSkills",
            sub_title: "Complete your profile by adding your skills, experience, and education to get the most out of myCareerNext. 🎯"
          })
        } else {
          if (data?.experience_details?.work_details === null) {
            setPopupData({
              title: "Complete your profile to stand out!",
              text: "ADD EXPERIENCE",
              url: "/profileview/experience",
              sub_title: " Add your experience and education details to unlock better job matches and personalized recommendations. 🚀"
            })
          } else {
            if (data?.educational_details === null || data?.educational_details === undefined) {
              setPopupData({
                title: "Complete your profile to stand out!",
                text: "ADD EDUCATION",
                url: "/profileview/education",
                sub_title: "Add your education details to unlock better job matches and personalized recommendations. 🚀"
              })
            } else {
              setPopupData(null);
            }
          }
        }
      });
    }
  }, [path])

  useEffect(() => {
    if (popupData) {
      const lastVisitDate = localStorage.getItem('lastVisitDate');
      const today = new Date().toLocaleDateString();

      if (lastVisitDate !== today) {
        setVisibleTopBar(true);
        localStorage.setItem('lastVisitDate', today);
      }
    }
  }, [popupData])

  // Check if the path is only /match_candidate/{number} and not any other sub-path
  const isMatchCandidateIdOnly = /^\/match_candidate\/\d+$/.test(path.pathname);
  return (
    <div
      className={`navigation-layout-container navigation-layout-${props.page}-container`}
    >
      {!props.sessionHeader ? <Header /> : <SessionHeader />}
      {/* <div className="dashboard-upper-container w-100" style={{ marginTop: "50px", backgroundColor: "#DAF7EC" }}>
        <div className="dashboard-spideman-text-container w-100">
          <div class="text-container w-100">
            <span class="date-2 moving-text w-100" data-text='Machine Learning Test'>Machine Learning Test</span>
          </div>
        </div>
      </div> */}
      {visibleTopBar && <>
        <div className="dashboard-upper-container" style={{ marginTop: "50px", backgroundColor: "#DAF7EC" }}>
          <div className="dashboard-spideman-text-container">
            <div className="Bitmap" >
              <Card.Img
                style={{ borderRadius: "50%" }}
                className="dashboard-spider-img"
                variant="top"
                src={candidateProfileData?.profile_photo || Upload}
              />
            </div>
            <div className="dashboard-user-text-container">
              <h1 className="header-2">
                Hello {candidateProfileData?.first_name ? candidateProfileData?.first_name : localStorage.getItem("user_name")},
              </h1>
              <h1 className="text-tiny-normal">
                {popupData?.title}
              </h1>
            </div>
          </div>
          <div className="dashboard-upper-container-right">
            <div className="dashboard-progress-circle-container nav-top-circle">
              <Progress.Circle
                style={{ width: 50 }}
                percent={candidateProfileData?.complete_percentage || 0}
                strokeColor="#1f6bd9"
                showInfo={true}
                strokeWidth={6}
              />
            </div>
            <div className="dashboard-progress-circle-text-container">
              <h4 className="date-1">
                your profile is{" "}
                {candidateProfileData?.complete_percentage || 0}
                %<br />
                complete.
              </h4>
            </div>
            <div className="dashboard-upper-container-divider" style={{ backgroundColor: "#1f6bd9" }}></div>
            <div className="dashboard-progress-extreme-right-container">
              <div className="dashboard-progress-extreme-right-container-text">
                <h1 className="date-2"> {popupData?.sub_title}</h1>
                <div
                  className="dashboard-address-container"
                  onClick={() => navigate(popupData?.url)}
                >
                  <h1 className="header-6 dashboard-address-text">
                    {popupData?.text}
                  </h1>
                  <img
                    src={nextArrow}
                    alt="arrow"
                    className="dashboard-address-arrow-image"
                  />
                </div>
              </div>
            </div>
            <div className="mb-auto cursor-pointer mt-1" onClick={() => setVisibleTopBar(false)}>
              <img src={CloseIcon} height={18} />
            </div>
          </div>
        </div>
      </>}
      <div className="navigation-layout-content-container-standard" style={{ marginTop: `${visibleTopBar ? '130px' : '50px'}` }}>
        {props.page !== "cep" && <>
          <div className={`${tryYourSelf ? 'd-none' : 'navigation-layout-sidebar-container'}`}>
            <div>
              <div className="sidebar-header-container">
                <h2 className="header-2 sidebar-header">{props.title}</h2>
                <div className="navigation-layout-container-divider"></div>
              </div>
              <div className="navigation-layout-survey-routes">
                {navigationLink.map((link) => {
                  return (
                    <NavLink
                      className="navigation-container-nav-link"
                      to={link.to}
                      key={link.to}
                    >
                      <div className="navigation-layout-nav-link-container">
                        <div
                          style={{
                            backgroundImage: `url(${path.pathname.split("/").includes(link.to)
                              ? link.activeImage
                              : link.inActiveImage
                              })`,
                          }}
                          className="requested-surveys-image nav-link-image"
                        ></div>
                        <h3 className="my-survey-link-text nav-link-text">
                          {link.title}
                        </h3>
                      </div>
                    </NavLink>
                  );
                })}
              </div>
              {isMatchCandidateIdOnly && <MatchCandidateFilter />}
            </div>
            {!isMatchCandidateIdOnly && <div className="navigation-quote-container">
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
            </div>}
          </div>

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
                  <div className="navigation-layout-sidebar-container">
                    <div>
                      <div className="sidebar-header-container">
                        <h2 className="header-2 sidebar-header">{props.title}</h2>
                        <div className="navigation-layout-container-divider"></div>
                      </div>
                      <div className="navigation-layout-survey-routes">
                        {navigationLink.map((link) => {
                          return (
                            <NavLink
                              className="navigation-container-nav-link"
                              to={link.to}
                              key={link.to}
                            >
                              <div className="navigation-layout-nav-link-container">
                                <div
                                  style={{
                                    backgroundImage: `url(${path.pathname.split("/").includes(link.to)
                                      ? link.activeImage
                                      : link.inActiveImage
                                      })`,
                                  }}
                                  className="requested-surveys-image nav-link-image"
                                ></div>
                                <h3 className="my-survey-link-text nav-link-text">
                                  {link.title}
                                </h3>
                              </div>
                            </NavLink>
                          );
                        })}
                      </div>
                    </div>
                    <div className="navigation-quote-container">
                      <p className="text-2 navigation-quote navigation-quote-1">
                        <ReactReadMoreReadLess
                          charLimit={200}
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
        </>}
        {returnOutlet()}
      </div>
    </div>
  );
}
