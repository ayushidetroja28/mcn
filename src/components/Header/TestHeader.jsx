import html2canvas from "html2canvas";
import {
  useCallback,
  useEffect,
  useState
} from "react";
import { NavDropdown } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Offcanvas, OffcanvasBody, OffcanvasHeader } from "reactstrap";
import { Menu, Upload } from "../../assets";
import calender from "../../assets/images/icons/calender.png";
import coin from "../../assets/images/icons/coin.png";
import dropdown from "../../assets/images/icons/dropdown.png";
import manager from "../../assets/images/icons/manager.png";
import reportImage from "../../assets/images/survey/sign-warning-icon-png-7.png";
import { getCandidateProfileAPI, getCandidateRankCardAPI, updateUserActivationTimeAPI } from "../../services/slices/authSlice";
import { getCEPActions, setCEPPlanId } from "../../services/slices/cepSlice";
import { getFileUploadURL } from "../../services/slices/projectSlice";
import { setImageAndUrl } from "../../services/slices/reportIssueSlice";
import {
  directlyCreateResponse,
  putTestResponseAndGetResult,
} from "../../services/slices/testSlice";
import { getTokenTransactionsApi } from "../../services/slices/tokenSlice";
import { firstCap } from "../../utils/utils";
import Loader from "../Loader";
import "./Header.styles.scss";
import NotificationList from "./NotificationList";
import VerticalHeader from "./VerticalHeader";

const TestHeader = (props) => {
  const [loader, setLoader] = useState(false);
  const location = useLocation();
  const {
    questions_set,
    skills,
    remainingTestTime,
    questionTime,
    testId,
    questionCounter,
    questionSetWithIds,
    test_session_id,
    reviewQuestionSet,
    directlyCreateResponsePointer,
  } = useSelector((state) => state.test);

  const [form, setForm] = useState(questions_set);
  const { cep_pointer, cep_plan_id } = useSelector((state) => state.cep);
  const [showLoader, setShowLoader] = useState(false);
  useEffect(() => {
    setForm(questions_set);
  }, [questions_set]);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { candidateProfileData, candidateRankCardData } = useSelector(
    (state) => state.auth
  );

  useEffect(() => {
    dispatch(
      getCandidateProfileAPI({
        candidate_ids: [Number(localStorage.getItem("user_id"))],
      })
    );
    dispatch(getTokenTransactionsApi());
    dispatch(getCandidateRankCardAPI());
  }, []);

  const { getTokenTransactionsData } = useSelector((state) => state.token);

  const handleLogout = () => {
    setTimeout(() => {
      dispatch(updateUserActivationTimeAPI({ "activity": "sign_out" })).then(() => {
      })
      localStorage.clear();
      localStorage.setItem("token", "");
      navigate("/");
    });
  };

  const onClickIcon = (name, path) => {
    if (name) {
      if (path === '/cep_career_goals') {
        dispatch(getCEPActions()).then((response) => {
          let status = response.data.response;
          if (status?.onboarded === "pending") {
            navigate("/cep_career_goals");
          } else if (status?.onboarded === "done") {
            // navigate("/cep_overview");
            navigate(`/cep_overview_details/${status?.cep_plan_id}`);
          }
        })
      } else {
        navigate(path);
      }
    } else {
      toast.info("Need to complete Personal Info!");
    }
  }

  const [show, setShow] = useState(false);

  const createTestResponse = (method, test_session_id, func) => {
    setShowLoader(true);
    let tmp = {
      id: "",
      answer: [],
    };
    let skill_id = skills;
    let response = [];
    let total_marks = 0;
    let question_answered = 0;
    let question_not_answered = 0;
    form.forEach((question, index) => {
      let tmp_obj = { ...tmp };
      tmp_obj.id = question.id;
      tmp_obj.flagged = question.flagged ? question.flagged : false;
      tmp_obj.time_remaining = questionTime[index];
      tmp_obj.time = questions_set[index].time_limit;
      tmp_obj.all_skills = questions_set[index].skill;
      if (
        question.question_type === "Single Choice" ||
        question.question_type === "True/False" ||
        question.question_type === "Video" ||
        question.question_type === "Audio" ||
        question.question_type === "Multiple Choice" ||
        question.question_type === "Scenario" ||
        question.question_type === "Arrangement"
      ) {
        let tmp_arr = [];
        if (question.response) {
          question.response.forEach((response) => {
            tmp_arr.push(
              `option${response + (question.question_type === "Arrangement" ? 0 : 1)
              }`
            );
          });
        } else {
          tmp_arr = null;
        }
        tmp_obj.answer = tmp_arr;
      } else {
        tmp_obj.answer = question.response ? question.response : null;
      }
      response.push(tmp_obj);
    });
    let question_answer = response;
    form.forEach((data) => {
      total_marks += data.marks;
      if (data.response && data.response.length !== 0) {
        question_answered++;
      } else {
        question_not_answered++;
      }
    });

    let payload = {
      index: questionSetWithIds.length - 1,
      test_id: testId,
      question_answer,
      duration: remainingTestTime,
      total_marks,
      question_answered,
      question_not_answered,
      skill_id,
      test_session_id: test_session_id,
    };
    if (cep_plan_id) {
      payload.cep_plan_id = cep_plan_id
    }

    props.handleStopProctoring();

    dispatch(putTestResponseAndGetResult(payload)).then((res) => {
      try {
        dispatch(directlyCreateResponse(false)).then(() => {
          func();
        });
      } catch (error) {
        dispatch(setCEPPlanId(null));
        // if (cep_pointer) {
        //   document.exitFullscreen();
        // } else {
        //   if (document.fullscreenElement) {
        //     document.exitFullscreen();
        //   }
        // }
        dispatch(directlyCreateResponse(false)).then(() => {
          func();
        });
      }

    })





  };

  const LoadedHeader = useCallback(
    ({ name, score, token_data }) => (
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
            onClick={() => {
              dispatch(directlyCreateResponse()).then(() => {
                createTestResponse("", test_session_id, () =>
                  onClickIcon(name, "/explore/projects")
                );
              });
            }}
            href="#"
            style={{ color: "#000" }}
          >
            Projects
          </NavDropdown.Item>
          <NavDropdown.Item
            onClick={() => {
              dispatch(directlyCreateResponse()).then(() => {
                createTestResponse("", test_session_id, () =>
                  onClickIcon(name, "/explore/assignments")
                );
              });
            }}
            href="#"
            style={{ color: "#000" }}
          >
            Assignment
          </NavDropdown.Item>
          <NavDropdown.Item
            onClick={() => {
              dispatch(directlyCreateResponse()).then(() => {
                createTestResponse("", test_session_id, () =>
                  onClickIcon(name, "/explore/trainings")
                );
              });
            }}
            href="#"
            style={{ color: "#000" }}
          >
            Trainings
          </NavDropdown.Item>
          <NavDropdown.Item
            onClick={() => {
              dispatch(directlyCreateResponse()).then(() => {
                createTestResponse("", test_session_id, () =>
                  onClickIcon(name, "/explore/tests")
                );
              });
            }}
            href="#"
            style={{ color: "#000" }}
          >
            Test
          </NavDropdown.Item>
          <NavDropdown.Item
            onClick={() => {
              dispatch(directlyCreateResponse()).then(() => {
                createTestResponse("", test_session_id, () =>
                  onClickIcon(name, "/explore/interviewer")
                );
              });
            }}
            href="#"
            style={{ color: "#000" }}
          >
            Interview
          </NavDropdown.Item>
          <NavDropdown.Item
            onClick={() => {
              dispatch(directlyCreateResponse()).then(() => {
                createTestResponse("", test_session_id, () =>
                  onClickIcon(name, "/explore/mentor")
                );
              });
            }}
            href="#"
            style={{ color: "#000" }}
          >
            Mentor Session
          </NavDropdown.Item>
          <NavDropdown.Item
            onClick={() => {
              dispatch(directlyCreateResponse()).then(() => {
                createTestResponse("", test_session_id, () =>
                  onClickIcon(name, "/explore/coach")
                );
              });
            }}
            href="#"
            style={{ color: "#000" }}
          >
            Coach Session
          </NavDropdown.Item>
          <NavDropdown.Item
            onClick={() => {
              dispatch(directlyCreateResponse()).then(() => {
                createTestResponse("", test_session_id, () =>
                  onClickIcon(name, "/explore/certification")
                );
              });
            }}
            href="#"
            style={{ color: "#000" }}
          >
            Certification
          </NavDropdown.Item>
        </NavDropdown>
        <NavDropdown
          onToggle={(data) => props.setNavOpen1(data)}
          title={
            <>
              <div className="my-auto my-12">
                <div className="d-flex justify-content-between">
                  <span className="text-white fs-14">Learn</span>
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
            onClick={() => {
              dispatch(directlyCreateResponse()).then(() => {
                createTestResponse("", test_session_id, () =>
                  onClickIcon(name, "/projects_overview")
                );
              });
            }}
            href="#"
            style={{ color: "#000" }}
          >
            Projects
          </NavDropdown.Item>
          <NavDropdown.Item
            onClick={() => {
              dispatch(directlyCreateResponse()).then(() => {
                createTestResponse("", test_session_id, () =>
                  onClickIcon(name, "/assignment_overview")
                );
              });
            }}
            href="#"
            style={{ color: "#000" }}
          >
            Assignment
          </NavDropdown.Item>
          <NavDropdown.Item
            onClick={() => {
              dispatch(directlyCreateResponse()).then(() => {
                createTestResponse("", test_session_id, () =>
                  onClickIcon(name, "/training_overview")
                );
              });
            }}
            href="#"
            style={{ color: "#000" }}
          >
            Trainings
          </NavDropdown.Item>
          <NavDropdown.Item
            onClick={() => {
              dispatch(directlyCreateResponse()).then(() => {
                createTestResponse("", test_session_id, () =>
                  onClickIcon(name, "/resume_interview")
                );
              });
            }}
            href="#"
            style={{ color: "#000" }}
          >
            Resume
          </NavDropdown.Item>
        </NavDropdown>
        <NavDropdown
          title={
            <>
              <div className="my-auto my-12">
                <div className="d-flex justify-content-between">
                  <span className="text-white fs-14">Network</span>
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
          onToggle={(data) => props.setNavOpen2(data)}
        >
          <NavDropdown.Item
            onClick={() => {
              dispatch(directlyCreateResponse()).then(() => {
                createTestResponse("", test_session_id, () =>
                  onClickIcon(name, "/survey")
                );
              });
            }}
            href="#"
            style={{ color: "#000" }}
          >
            Survey
          </NavDropdown.Item>
          <NavDropdown.Item
            onClick={() => {
              dispatch(directlyCreateResponse()).then(() => {
                createTestResponse("", test_session_id, () =>
                  onClickIcon(name, "/feedback/overview")
                );
              });
            }}
            href="#"
            style={{ color: "#000" }}
          >
            Feedback
          </NavDropdown.Item>
          <NavDropdown.Item
            onClick={() => {
              dispatch(directlyCreateResponse()).then(() => {
                createTestResponse("", test_session_id, () =>
                  onClickIcon(name, "/recommendations/overview")
                );
              });
            }}
            href="#"
            style={{ color: "#000" }}
          >
            Recommendations
          </NavDropdown.Item>
          <NavDropdown.Item
            onClick={() => {
              dispatch(directlyCreateResponse()).then(() => {
                createTestResponse("", test_session_id, () =>
                  onClickIcon(name, "/connection/overview")
                );
              });
            }}
            href="#"
            style={{ color: "#000" }}
          >
            Connection
          </NavDropdown.Item>
        </NavDropdown>
        <NavDropdown
          title={
            <>
              <div className="my-auto my-12">
                <div className="d-flex justify-content-between">
                  <span className="text-white fs-14">Evaluate</span>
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
          onToggle={(data) => props.setNavOpen3(data)}
        >
          <NavDropdown.Item
            onClick={() => {
              dispatch(directlyCreateResponse()).then(() => {
                createTestResponse("", test_session_id, () =>
                  onClickIcon(name, "/test")
                );
              });
            }}
            href="#"
            style={{ color: "#000" }}
          >
            Test
          </NavDropdown.Item>
          <NavDropdown.Item
            onClick={() => {
              dispatch(directlyCreateResponse()).then(() => {
                createTestResponse("", test_session_id, () =>
                  onClickIcon(name, "/interview/overview")
                );
              });
            }}
            href="#"
            style={{ color: "#000" }}
          >
            Interview
          </NavDropdown.Item>
          <NavDropdown.Item
            onClick={() => {
              dispatch(directlyCreateResponse()).then(() => {
                createTestResponse("", test_session_id, () =>
                  onClickIcon(name, "/mentor/overview")
                );
              });
            }}
            href="#"
            style={{ color: "#000" }}
          >
            Mentor Session
          </NavDropdown.Item>
          <NavDropdown.Item
            onClick={() => {
              dispatch(directlyCreateResponse()).then(() => {
                createTestResponse("", test_session_id, () =>
                  onClickIcon(name, "/coach/overview")
                );
              });
            }}
            href="#"
            style={{ color: "#000" }}
          >
            Coach Session
          </NavDropdown.Item>
          <NavDropdown.Item
            id="header_resume_interview"
            onClick={() => {
              localStorage.setItem("guest_user", false); dispatch(directlyCreateResponse()).then(() => {
                createTestResponse("", test_session_id, () =>
                  onClickIcon(name, "/resume_interview")
                );
              });
            }}
            href="#"
            style={{ color: "#000" }}
          >
            Resume Interview
          </NavDropdown.Item>
        </NavDropdown>
        {/* <div className="my-12 ms-2 me-4 my-auto d-flex justify-content-between header-pointer-link">
          <span
            className="text-white fs-14"
            onClick={() => {
              if (!props.navOpen4) {
                props.setNavOpen4(true);
              } else {
                dispatch(directlyCreateResponse()).then(() => {
                  createTestResponse("", test_session_id, () =>
                    onClickIcon(name, "/jobs_overview")
                  );
                });
              }
            }}
          >
            Jobs
          </span>
        </div> */}
        <div className="vl"></div>
        <div className="my-12 mx-4 d-flex justify-content-between">
          <img className="my-auto me-1" src={manager} height={22} alt="" />
          <div className="d-flex my-auto flex-column">
            <span className="text-white fs-10 fw-semibold">
              {score || 0}
            </span>
            <span className="text-white fs-8">Profile Score</span>
          </div>
        </div>
        <div className="vl"></div>
        <div
          className="my-12 mx-4 d-flex justify-content-between cursor-pointer"
          onClick={() => {
            if (!props.navOpen5) {
              props.setNavOpen5(true);
            } else {
              dispatch(directlyCreateResponse()).then(() => {
                createTestResponse("", test_session_id, () =>
                  onClickIcon(name, "/token")
                );
              });
            }
          }}
        >
          <img className="my-auto me-1" src={coin} height={20} alt="" />
          <div className="d-flex my-auto flex-column">
            <span className="text-white fs-10 fw-semibold">
              {token_data || 0}
            </span>
            <span className="text-white fs-8">Tokens</span>
          </div>
        </div>
        <div className="vl"></div>
        <img
          className="my-auto mx-4 my-12 cursor-pointer"
          src={calender}
          height={22}
          alt="calendar"
          onClick={() => {
            if (!props.navOpen6) {
              props.setNavOpen6(true);
            } else {
              dispatch(directlyCreateResponse()).then(() => {
                createTestResponse("", test_session_id, () =>
                  onClickIcon(name, "/activity_calendar")
                );
              });
            }
          }}
        />
        <div className="vl"></div>
        <img
          className="my-auto mx-4 my-12 cursor-pointer"
          src={reportImage}
          height={22}
          alt="report"
          onClick={() => {
            if (!props.navOpen7) {
              props.setNavOpen7(true);
            } else {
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
            }
          }}
        />
        <div className="vl"></div>
      </>
    ),
    []
  );

  useEffect(() => {
    props.setNavOpen10(show);
  }, [show]);

  // useEffect(() => {
  //   setShow(props.navOpen10);
  // }, [props.navOpen10]);

  return (
    <>
      <div className="header-div">
        {loader && <Loader />}
        <div className="header d-flex flex-wrap align-items-center">
          <div className="header-left d-flex">
            <div className="header-open-icon">
              <img
                className="my-auto ms-2 cursor-pointer"
                src={Menu}
                height={28}
                onClick={() => {
                  props.setNavOpen10(true);
                  setShow(true);
                }}
              />
            </div>
            <Link to={"/dashboard"} className="logo">
              <span className="text-white heading">
                my<span className="text-warning">CareerNext</span>
              </span>
            </Link>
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
              <NavDropdown
                title={
                  <>
                    <img
                      alt=""
                      className="rounded-5 me-2"
                      src={candidateProfileData?.profile_photo || Upload}
                      height="30"
                      width="30"
                    />
                    <span>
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
                onToggle={(data) => props.setNavOpen9(data)}
              >
                <NavDropdown.Item
                  onClick={() => {
                    dispatch(directlyCreateResponse()).then(() => {
                      createTestResponse("", test_session_id, () =>
                        onClickIcon(candidateProfileData?.first_name, "/cep_career_goals")
                      );
                    });
                  }}
                  href="#"
                  style={{ color: "#000" }}
                >
                  CEP
                </NavDropdown.Item>
                <NavDropdown.Item
                  onClick={() => {
                    dispatch(directlyCreateResponse()).then(() => {
                      createTestResponse("", test_session_id, () =>
                        onClickIcon(candidateProfileData?.first_name, "/badge")
                      );
                    });
                  }}
                  href="#"
                  style={{ color: "#000" }}
                >
                  Badge
                </NavDropdown.Item>
                <NavDropdown.Item
                  onClick={() => {
                    dispatch(directlyCreateResponse()).then(() => {
                      createTestResponse("", test_session_id, () =>
                        navigate("/profileview/personalInfo")
                      );
                    });
                  }}
                  href="#"
                  style={{ color: "#000" }}
                >
                  Profile
                </NavDropdown.Item>
                <NavDropdown.Item
                  onClick={() => {
                    dispatch(directlyCreateResponse()).then(() => {
                      createTestResponse("", test_session_id, () =>
                        navigate("/resetPassword")
                      );
                    });
                  }}
                  href="#"
                  style={{ color: "#000" }}
                >
                  Reset Password
                </NavDropdown.Item>
                <NavDropdown.Item
                  onClick={() => {
                    dispatch(directlyCreateResponse()).then(() => {
                      createTestResponse("", test_session_id, () =>
                        handleLogout()
                      );
                    });
                  }}
                  href="#"
                  style={{ color: "#000" }}
                >
                  Logout
                </NavDropdown.Item>
              </NavDropdown>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TestHeader;
