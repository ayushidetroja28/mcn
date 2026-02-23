import html2canvas from "html2canvas";
import React, { useCallback, useEffect, useState } from "react";
import { NavDropdown, OverlayTrigger, Tooltip } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Offcanvas, OffcanvasBody, OffcanvasHeader } from "reactstrap";
import { Menu, Upload } from "../../assets";
import calender from "../../assets/images/icons/calender.png";
import coin from "../../assets/images/icons/coin.png";
import dropdown from "../../assets/images/icons/dropdown.png";
import manager from "../../assets/images/icons/manager.png";
import reportImage from "../../assets/images/survey/sign-warning-icon-png-7.png";
import { getCandidateProfileAPI, getCandidateRankCardAPI, randomQuoteAPI, updateUserActivationTimeAPI } from "../../services/slices/authSlice";
import { getFileUploadURL } from "../../services/slices/projectSlice";
import { setImageAndUrl } from "../../services/slices/reportIssueSlice";
import { getTokenTransactionsApi } from "../../services/slices/tokenSlice";
import { firstCap } from "../../utils/utils";
import * as Icon from "react-feather";
import Loader from "../Loader";
import "./Header.styles.scss";
import NotificationList from "./NotificationList";
import VerticalHeader from "./VerticalHeader";
import { getCEPActions } from "../../services/slices/cepSlice";
import { useRef } from "react";
import SearchList from "./SearchList";
import { searchListMainAPI } from "../../services/slices/searchSlice";
import { useRazorpay } from 'react-razorpay';
import { getUserPaymentAPI } from "../../services/slices/profileSlice";

const Header = () => {
  const [loader, setLoader] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const tenant_id = localStorage.getItem("tenant_id");
  const { candidateProfileData, candidateRankCardData } = useSelector(
    (state) => state.auth
  );

  const { loading } = useSelector((state) => state.search);
  const [cepLoading, setCEPLoading] = useState(false);

  const loadScript = (src) => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = src;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };



  useEffect(() => {
    dispatch(getUserPaymentAPI());
    dispatch(randomQuoteAPI());
  }, [])

  const nextActivity = (name, path) => {
    if (name) {
      if (path === '/cep_career_goals') {
        dispatch(getCEPActions()).then((response) => {
          setCEPLoading(false);
          let status = response.data.response;
          if (status?.onboarded === "pending") {
            navigate("/cep_career_goals");
          } else if (status?.onboarded === "done") {
            navigate(`/cep_overview_details/${status?.cep_plan_id}`);
            // navigate("/cep_overview");
          }
        })
      } else {
        setCEPLoading(false);
        navigate(path);
      }
    } else {
      setCEPLoading(false);
      toast.info("Need to complete Personal Info!");
    }
  }
  const { getUserPaymentData } = useSelector((state) => state.profile);

  const onClickIcon = (name, path) => {
    // if (getUserPaymentData?.no_of_free_days !== 9999) {
    //   if (getUserPaymentData?.days_on_platform > getUserPaymentData?.no_of_free_days) {
    //     navigate("/profileview/personalInfo");
    //     toast.error("Please upgrade your plan!")
    //   } else {
    //     nextActivity(name, path);
    //   }
    // } else {
    //   nextActivity(name, path);
    // }
    nextActivity(name, path);
  }

  useEffect(() => {
    dispatch(
      getCandidateProfileAPI({
        candidate_ids: [Number(localStorage.getItem("user_id"))],
      })
    );
    dispatch(getCandidateRankCardAPI());
    dispatch(getTokenTransactionsApi());
  }, []);


  const { getTokenTransactionsData } = useSelector((state) => state.token);

  const handleLogout = () => {
    setTimeout(() => {
      dispatch(updateUserActivationTimeAPI({ "activity": "sign_out" }))
      navigate("/");
      localStorage.clear();
      localStorage.clear();
      localStorage.setItem("token", "");
    });
  };

  const renderTooltip = (props) => (
    <Tooltip id="button-tooltip" {...props}>
      Report Issue!
    </Tooltip>
  );

  const [show, setShow] = useState(false);
  const [search, setSearch] = useState(location.pathname.includes("/search") ? location.search.replaceAll("?search=", "") : "");

  const LoadedHeader = useCallback(({ name, score, token_data }) => (
    <>
      <NavDropdown
        title={
          <>
            <div className="my-auto my-12">
              <div className="d-flex justify-content-between">
                <span id="header_explore" className="text-white fs-14">Explore</span>
                <img
                  className="my-auto ms-2"
                  src={dropdown}
                  height={6}
                  alt=""
                />
              </div>
            </div>
          </>
        }
        id="basic-nav-dropdown"
      >

        <NavDropdown.Item
          id="header_training"
          onClick={() => onClickIcon(name, "/explore/trainings")}
          href="#"
          style={{ color: "#000" }}
        >
          Trainings
        </NavDropdown.Item>
        <NavDropdown.Item
          id="header_test"
          onClick={() => onClickIcon(name, "/explore/tests")}
          href="#"
          style={{ color: "#000" }}
        >
          Test
        </NavDropdown.Item>
        <NavDropdown.Item
          id="header_assignment"
          onClick={() => onClickIcon(name, "/explore/assignments")}
          href="#"
          style={{ color: "#000" }}
        >
          Assignments
        </NavDropdown.Item>
        <NavDropdown.Item
          id="header_projects"
          onClick={() => onClickIcon(name, "/explore/projects")}
          href="#"
          style={{ color: "#000" }}
        >
          Projects
        </NavDropdown.Item>

        {tenant_id !== 'COMMAHBS' && <>
          <NavDropdown.Item
            id="header_interview"
            onClick={() => onClickIcon(name, "/explore/interviewer")}
            href="#"
            style={{ color: "#000" }}
          >
            Interview
          </NavDropdown.Item>
          <NavDropdown.Item
            id="header_mentor"
            onClick={() => onClickIcon(name, "/explore/mentor")}
            href="#"
            style={{ color: "#000" }}
          >
            Mentor Session
          </NavDropdown.Item>
          <NavDropdown.Item
            id="header_coach"
            onClick={() => onClickIcon(name, "/explore/coach")}
            href="#"
            style={{ color: "#000" }}
          >
            Coach Session
          </NavDropdown.Item>
        </>}
        <NavDropdown.Item
          id="header_videos"
          onClick={() => onClickIcon(name, "/explore/videos")}
          href="#"
          style={{ color: "#000" }}
        >
          Videos
        </NavDropdown.Item>
        <NavDropdown.Item
          id="header_videos"
          onClick={() => onClickIcon(name, "/explore/short_course")}
          href="#"
          style={{ color: "#000" }}
        >
          Short Course
        </NavDropdown.Item>
        <NavDropdown.Item
          id="header_coach"
          onClick={() => onClickIcon(name, "/explore/certification")}
          href="#"
          style={{ color: "#000" }}
        >
          Certification
        </NavDropdown.Item>
        <NavDropdown.Item
          id="header_coach"
          onClick={() => onClickIcon(name, "/resume_builder")}
          href="#"
          style={{ color: "#000" }}
        >
          Resume Builder
        </NavDropdown.Item>
      </NavDropdown>
      <NavDropdown
        title={
          <>
            <div className="my-auto my-12">
              <div className="d-flex justify-content-between">
                <span id="header_learn" className="text-white fs-14">Learn</span>
                <img
                  className="my-auto ms-2"
                  src={dropdown}
                  height={6}
                  alt=""
                />
              </div>
            </div>
          </>
        }
        id="basic-nav-dropdown"
      >
        <NavDropdown.Item
          id="header_projects"
          onClick={() => onClickIcon(name, "/projects_overview")}
          href="#"
          style={{ color: "#000" }}
        >
          Projects
        </NavDropdown.Item>
        <NavDropdown.Item
          id="header_assignment"
          onClick={() => onClickIcon(name, "/assignment_overview")}
          href="#"
          style={{ color: "#000" }}
        >
          Assignment
        </NavDropdown.Item>
        <NavDropdown.Item
          id="header_training"
          onClick={() => onClickIcon(name, "/training_overview")}
          href="#"
          style={{ color: "#000" }}
        >
          Trainings
        </NavDropdown.Item>
        {/* <NavDropdown.Item
          id="header_training"
          onClick={() => onClickIcon(name, "/instructor/overview")}
          href="#"
          style={{ color: "#000" }}
        >
          Instructor Session
        </NavDropdown.Item> */}
        <NavDropdown.Item
          id="header_certificate"
          onClick={() => onClickIcon(name, "/certificate/overview")}
          href="#"
          style={{ color: "#000" }}
        >
          Certificates
        </NavDropdown.Item>
      </NavDropdown>
      <NavDropdown
        title={
          <>
            <div className="my-auto my-12">
              <div className="d-flex justify-content-between">
                <span id="header_network" className="text-white fs-14">Connect</span>
                <img
                  className="my-auto ms-2"
                  src={dropdown}
                  height={6}
                  alt=""
                />
              </div>
            </div>
          </>
        }
        id="basic-nav-dropdown"
      >
        <NavDropdown.Item
          id="header_connection"
          onClick={() => onClickIcon(name, "/connection/overview")}
          href="#"
          style={{ color: "#000" }}
        >
          Connection
        </NavDropdown.Item>
        <NavDropdown.Item
          id="header_survey"
          onClick={() => onClickIcon(name, "/survey")}
          href="#"
          style={{ color: "#000" }}
        >
          Survey
        </NavDropdown.Item>
        <NavDropdown.Item
          id="header_feedback"
          onClick={() => onClickIcon(name, "/feedback/overview")}
          href="#"
          style={{ color: "#000" }}
        >
          Feedback
        </NavDropdown.Item>
        <NavDropdown.Item
          id="header_recommendations"
          onClick={() => onClickIcon(name, "/recommendations/overview")}
          href="#"
          style={{ color: "#000" }}
        >
          Recommendations
        </NavDropdown.Item>
      </NavDropdown>
      <NavDropdown
        title={
          <>
            <div className="my-auto my-12">
              <div className="d-flex justify-content-between">
                <span id="header_evaluate" className="text-white fs-14">Evaluate</span>
                <img
                  className="my-auto ms-2"
                  src={dropdown}
                  height={6}
                  alt=""
                />
              </div>
            </div>
          </>
        }
        id="basic-nav-dropdown"
      >
        <NavDropdown.Item
          id="header_test"
          onClick={() => onClickIcon(name, "/test")}
          href="#"
          style={{ color: "#000" }}
        >
          Test
        </NavDropdown.Item>
        {tenant_id !== 'COMMAHBS' && <>
          <NavDropdown.Item
            id="header_interview"
            onClick={() => onClickIcon(name, "/interview/overview")}
            href="#"
            style={{ color: "#000" }}
          >
            Interview
          </NavDropdown.Item>
          <NavDropdown.Item
            id="header_mentor"
            onClick={() => onClickIcon(name, "/mentor/overview")}
            href="#"
            style={{ color: "#000" }}
          >
            Mentor Session
          </NavDropdown.Item>
          <NavDropdown.Item
            id="header_coach"
            onClick={() => onClickIcon(name, "/coach/overview")}
            href="#"
            style={{ color: "#000" }}
          >
            Coach Session
          </NavDropdown.Item>
          <NavDropdown.Item
            id="header_resume_interview"
            onClick={() => { localStorage.setItem("guest_user", false); onClickIcon(name, "/resume_interview") }}
            href="#"
            style={{ color: "#000" }}
          >
            Resume Interview
          </NavDropdown.Item>
          <NavDropdown.Item
            id="header_resume_interview"
            onClick={() => { localStorage.setItem("guest_user", false); onClickIcon(name, "/mock_interview") }}
            href="#"
            style={{ color: "#000" }}
          >
            Mock Interview
          </NavDropdown.Item>

        </>}
      </NavDropdown>
      {tenant_id !== 'COMMAHBS' && <div className="my-12 ms-2 me-4 my-auto d-flex justify-content-between header-pointer-link">
        <span
          id="header_jobs"
          className="text-white fs-14"

          onClick={() => onClickIcon(name, "/jobs_overview")}
        >
          Jobs
        </span>
      </div>}
      <div className="vl"></div>
      <div className="my-12 mx-3 d-flex justify-content-between">
        <img className="my-auto me-1" src={manager} height={22} alt="" />
        <div className="d-flex my-auto flex-column">
          <span className="text-white fs-10 fw-semibold" id="header_profile_score_value">
            {score}
          </span>
          <span id="header_profile_score" className="text-white fs-8">Profile Score</span>
        </div>
      </div>
      <div className="vl"></div>
      <div
        className="my-12 mx-3 d-flex justify-content-between cursor-pointer"
        onClick={() => onClickIcon(name, "/token")}
      >
        <img className="my-auto me-1" src={coin} height={20} alt="" />
        <div className="d-flex my-auto flex-column">
          <span id="header_token_value" className="text-white fs-10 fw-semibold">
            {token_data}
          </span>
          <span id="header_tokens" className="text-white fs-8">Tokens</span>
        </div>
      </div>
      {/* <div className="vl"></div>
      <img
        id="header_calender"
        className="my-auto mx-3 my-12 cursor-pointer"
        src={calender}
        height={22}
        alt="calendar"
        onClick={() => onClickIcon(name, "/activity_calendar")}
      /> */}
      <div className="vl"></div>
      <OverlayTrigger
        placement="bottom"
        delay={{ show: 250, hide: 400 }}
        overlay={renderTooltip}
      >
        <img
          id="header_report"
          className="my-auto mx-3 my-12 cursor-pointer"
          src={reportImage}
          height={22}
          alt="report"
          onClick={() => {
            setLoader(true);
            html2canvas(document.body).then(function (canvas) {
              const base64Canvas = canvas
                .toDataURL("image/jpeg")
                .split("base64,")[1];
              dispatch(
                getFileUploadURL({
                  uploads: [
                    {
                      content: base64Canvas,
                      filename: "issue-image.jpg",
                      tag: "projects",
                      type: "image",
                    },
                  ],
                })
              ).then((response) => {
                let path = location.pathname;
                dispatch(
                  setImageAndUrl({
                    image: response.data.payload[0],
                    location: path,
                  })
                ).then(() => onClickIcon(name, "/report_issue"));
              });
            });
          }}
        />
      </OverlayTrigger>
      <div className="vl"></div>
    </>
  ), []);

  const callSearchAPI = () => {
    // if (getUserPaymentData?.no_of_free_days !== 9999) {
    //   if (getUserPaymentData?.days_on_platform > getUserPaymentData?.no_of_free_days) {
    //     navigate("/profileview/personalInfo");
    //     toast.error("Please upgrade your plan!")
    //   } else {
    //     dispatch(searchListMainAPI(`?search=${search}`)).then((res) => {
    //       if (res?.status === 200) {
    //         navigate(`/explore/${res?.data?.resource_type}?search=${search}`);
    //       }
    //     })
    //   }
    // } else {
    //   dispatch(searchListMainAPI(`?search=${search}`)).then((res) => {
    //     if (res?.status === 200) {
    //       navigate(`/explore/${res?.data?.resource_type}?search=${search}`);
    //     }
    //   })
    // }
    dispatch(searchListMainAPI(`?search=${search}`)).then((res) => {
      if (res?.status === 200) {
        navigate(`/explore/${res?.data?.resource_type}?search=${search}`);
      }
    })

  }

  return (
    <>
      <div className="header-div">
        {(loader || loading) && <Loader />}
        {cepLoading && <Loader />}
        <div className="header d-flex flex-wrap align-items-center">
          <div className="header-left d-flex">
            <div className="header-open-icon">
              <img
                className="my-auto ms-2 cursor-pointer"
                src={Menu}
                height={28}
                onClick={() => setShow(true)}
              />
            </div>
            <div className="logo cursor-pointer" onClick={() => onClickIcon(candidateProfileData?.first_name, "/dashboard")}>
              <span className="text-white heading" id="header_mycareernext">
                my<span className="text-warning">CareerNext</span>
              </span>
            </div>
            {!location.pathname?.includes("explore") && <div className="search-box ms-3" style={{ marginTop: "9px" }}>
              <SearchList search={search} setSearch={setSearch} callSearchAPI={callSearchAPI} getUserPaymentData={getUserPaymentData} />
            </div>}
          </div>


          <Offcanvas isOpen={show} className="canvas-width">
            <OffcanvasHeader>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="offcanvas"
                aria-label="Close"
                onClick={() => setShow(false)}
              ></button>
            </OffcanvasHeader>
            <OffcanvasBody className="landing-page custom-side-header">
              <VerticalHeader
                candidateRankCardData={candidateRankCardData}
                getTokenTransactionsData={getTokenTransactionsData}
                setShow={setShow}
              />
            </OffcanvasBody>
          </Offcanvas>
          <div className="header-right">
            <div className="d-flex justify-content-end align-items-end">
              <ul className="nav col-12 col-lg-auto ms-lg-auto header-ul header-responsive">
                <LoadedHeader name={candidateProfileData?.first_name} score={candidateProfileData?.profile_score || 0} token_data={getTokenTransactionsData?.tokens_remaining || 0} />
              </ul>
              <NotificationList />
              <div className="vl"></div>
              <div>
                <NavDropdown
                  title={
                    <>
                      <img
                        id="header_profile_photo"
                        alt=""
                        className="rounded-5 me-2"
                        src={candidateProfileData?.profile_photo || Upload}
                        height="30"
                        width="30"
                      />
                      <span id="header_first_name" className="header_first_name">
                        {firstCap(candidateProfileData?.first_name) || ""}
                      </span>
                      <img
                        className="my-auto ms-2"
                        src={dropdown}
                        height={6}
                        alt=""
                      />
                    </>
                  }
                  id="basic-nav-dropdown"
                  className="position-relative"
                >
                  <NavDropdown.Item
                    id="header_cep"
                    onClick={() => { setCEPLoading(true); onClickIcon(candidateProfileData?.first_name, "/cep_career_goals") }}
                    href="#"
                    style={{ color: "#000" }}
                  >
                    CEP
                  </NavDropdown.Item>
                  <NavDropdown.Item
                    id="header_badge"
                    onClick={() => onClickIcon(candidateProfileData?.first_name, "/badge")}
                    href="#"
                    style={{ color: "#000" }}
                  >
                    Badge
                  </NavDropdown.Item>
                  <NavDropdown.Item
                    id="header_profile"
                    onClick={() => navigate("/profileview/personalInfo")}
                    href="#"
                    style={{ color: "#000" }}
                  >
                    Profile
                  </NavDropdown.Item>
                  <NavDropdown.Item
                    id="header_resetpassword"
                    onClick={() => navigate("/resetPassword")}
                    href="#"
                    style={{ color: "#000" }}
                  >
                    Reset Password
                  </NavDropdown.Item>
                  {/* <NavDropdown.Item
                  id="header_resetpassword"
                  onClick={() => handlePayment()}
                  href="#"
                  style={{ color: "#000" }}
                >
                  Payment
                </NavDropdown.Item> */}
                  <NavDropdown.Item
                    id="header_logout"
                    onClick={handleLogout}
                    href="#"
                    style={{ color: "#000" }}
                  >
                    Logout
                  </NavDropdown.Item>
                </NavDropdown>
                {getUserPaymentData?.is_premium === 1 && <div className="position-absolute" style={{ fontSize: "10px", top: "-6px", right: "0px" }}>
                  <p className="text-primary fw-bold  rounded rounded-1 bg-white px-1" >Pro</p>
                </div>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
