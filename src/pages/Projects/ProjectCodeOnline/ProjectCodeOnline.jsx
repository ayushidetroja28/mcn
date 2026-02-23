import { useEffect, useRef, useState } from "react";
import * as Icon from "react-feather";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import back from "../../../assets/images/survey/left-arrow-blue.png";
import {
  ButtonPrimary,
  ButtonSecondary,
  ButtonSecondaryOutlined,
} from "../../../components/Buttons/Buttons";
import ProjectInstructionsModal from "../../../components/Modal/ProjectInstaructionsModal";
import { createPath } from "../../../components/Survey/utilities/helpers";
import SurveyFormConfirmation from "../../../components/SurveyFormConfirmation/SurveyFormConfirmation";
import { getAssignmentDetail, getAssignmentInstance, getEKSScaleStatusAPI, postEKSScaleAPI } from "../../../services/slices/assignmentSlice";
import {
  createCodeServer,
  deleteCodeServer,
  getProjectDetails,
  getProjectInstance,
  saveCodeServerData,
  setProjectInstanceId,
  setUploadTab,
} from "../../../services/slices/projectSlice";
import LoadingModal from "../../ResumeInterview/Modal/LoadingModal";
import "../SubmitProject/SubmitProject.scss";
import "./ProjectCodeOnline.scss";
import { toast } from "react-toastify";
import EKSNotRunnigModal from "./EKSNotRunnigModal";


export default function ProjectCodeOnline(props) {
  const {
    projectDetails,
    codeserverId,
  } = useSelector((state) => state.project);
  const { assignment_details } = useSelector((state) => state.assignment);
  const [showLoader, setShowLoader] = useState(false);
  const [creatingModal, setCreatingModal] = useState(true);
  const [modalPointer, setModalPointer] = useState(false);
  const [codeServerUrl, setCodeServerUrl] = useState(false);
  const [loaderText, setLoaderText] = useState(
    "Setting up the IDE"
  );//Initializing the IDE environment.
  const [text1, setText1] = useState(false);
  const [text2, setText2] = useState(false);
  const [updateDone, setUpdateDone] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [openInstructions, setOpenInstructions] = useState(false);
  let path = useLocation();
  const { id, instanceId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  let counter = 11;
  const [isFullScreen, setISFullScreen] = useState(false);
  const iframeRef = useRef(null);
  const [eksModal, setEKSModal] = useState(false);

  useEffect(() => {
    let eksTimer;
    let eksTimer2;
    dispatch(getEKSScaleStatusAPI()).then((getEKSRes) => {
      if (getEKSRes?.data?.is_scaled === true) {
        setUpdateDone(true);
      } else if (getEKSRes?.data?.is_scaled === false) {
        setCreatingModal(false);
        setEKSModal(true);
      } else {
        navigate(-1);
        toast.error("Someting went wrong!");
      }
    })
    return () => {
      clearTimeout(eksTimer)
      clearTimeout(eksTimer2)
    };
  }, [])

  useEffect(() => {
    if (updateDone) {
      const timer = setTimeout(() => {
        setLoaderText("Initializing the IDE");//Booting up the IDE components.
        setText1(true);
      }, 20000);
      return () => clearTimeout(timer);
    }
  }, [updateDone]);

  useEffect(() => {
    if (text1) {
      const timer = setTimeout(() => {
        setLoaderText("Configuring the IDE");//Customizing the IDE settings.
        setText2(true);
      }, 20000);
      return () => clearTimeout(timer);
    }
  }, [text1]);

  useEffect(() => {
    if (text2) {
      const timer = setTimeout(() => {
        setLoaderText("IDE is launching..10");//Launch sequence for IDE initiated
        setModalPointer(true);
      }, 20000);
      return () => clearTimeout(timer);
    }
  }, [text2]);

  useEffect(() => {
    if (modalPointer) {
      const interval = setInterval(() => {
        setLoaderText(`IDE is launching..${counter - 1}`);
        counter = counter - 1;
      }, 1000);
      const timer = setTimeout(() => {
        setCreatingModal(false);
        clearInterval(interval);
      }, 10000);
      return () => clearTimeout(timer);
    }
  }, [modalPointer]);

  const getProjectName = () => {
    if (props.assignment) {
      return " - " + assignment_details.name;
    } else {
      return " - " + projectDetails.name;
    }
  };

  const getHeader = (pathname) => {
    let path = pathname.split("/");
    if (path.includes("recommended_projects") || path.includes("my_projects")) {
      return "Submit Project";
    }
    if (
      path.includes("recommended_assignments") ||
      path.includes("my_assignments")
    ) {
      return "Submit Assignment";
    }
  };

  useEffect(() => {
    if (updateDone) {
      if (props.assignment) {
        dispatch(getAssignmentDetail(id)).then((res) => {
          let payload = {
            username: localStorage.getItem("user_name"),
            instance_id: instanceId?.toString(),
            module_type: "assignment"
          };
          if (localStorage.getItem("ide_type") === "jupyterNotebook") {
            payload.ide_type = "jupyterNotebook";
          }
          dispatch(getAssignmentInstance(instanceId)).then((res2) => {
            if (res2?.data?.response?.code_zip === null && res2?.data?.response?.code_online === null) {
              if (res?.data?.response?.template_file) {
                payload.template_file = res?.data?.response?.template_file;
              }
            } else {
              payload.template_file = res2?.data?.response?.code_zip || res2?.data?.response?.code_online;
            }
            if (res?.data?.response?.data_files) {
              payload.data_files = res?.data?.response?.data_files;
            }
            dispatch(createCodeServer(payload)).then((response) => {
              console.log("--------response-----------", response);
              if (response) {
                localStorage.removeItem("ide_type");
                setCodeServerUrl(response?.data?.url);
              } else {
                navigate(-1);
                toast.error("Someting went wrong!");
              }
            });
          });
        });
      } else {
        dispatch(getProjectDetails(id)).then((res) => {
          let payload = {
            username: localStorage.getItem("user_name"),
            instance_id: instanceId?.toString(),
            module_type: "project"
          };
          if (localStorage.getItem("ide_type") === "jupyterNotebook") {
            payload.ide_type = "jupyterNotebook";
          }
          dispatch(getProjectInstance(instanceId)).then((res2) => {
            if (res2?.data?.response?.code_zip === null && res2?.data?.response?.code_online === null) {
              if (res?.data?.response?.template_file) {
                payload.template_file = res?.data?.response?.template_file;
              }
            } else {
              payload.template_file = res2?.data?.response?.code_zip || res2?.data?.response?.code_online;
            }
            if (res?.data?.response?.data_files) {
              payload.data_files = res?.data?.response?.data_files;
            }
            dispatch(createCodeServer(payload)).then((response) => {
              console.log("-------payload-------", payload);

              console.log("----response---create code server----", response);
              if (response) {
                localStorage.removeItem("ide_type");
                setCodeServerUrl(response?.data?.url);
              } else {
                navigate(-1);
                toast.error("Someting went wrong!");
              }
            });
          });
        });
      }
    }

  }, [updateDone]);

  const enterFullScreen = () => {
    setISFullScreen(true);
    if (iframeRef.current) {
      if (iframeRef.current.requestFullscreen) {
        iframeRef.current.requestFullscreen();
      } else if (iframeRef.current.mozRequestFullScreen) { /* Firefox */
        iframeRef.current.mozRequestFullScreen();
      } else if (iframeRef.current.webkitRequestFullscreen) { /* Chrome, Safari and Opera */
        iframeRef.current.webkitRequestFullscreen();
      } else if (iframeRef.current.msRequestFullscreen) { /* IE/Edge */
        iframeRef.current.msRequestFullscreen();
      }
    }
  };

  useEffect(() => {
    function onFullscreenChange() {
      if (!Boolean(document.fullscreenElement)) {
        setISFullScreen(false);
      }
    }
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  const exitFullScreen = () => {
    setISFullScreen(false);
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.mozCancelFullScreen) { /* Firefox */
      document.mozCancelFullScreen();
    } else if (document.webkitExitFullscreen) { /* Chrome, Safari and Opera */
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) { /* IE/Edge */
      document.msExitFullscreen();
    }
  };


  const getICON = () => (isFullScreen ? <Icon.Minimize2 className="ficon my-auto cursor-pointer" size={20} onClick={() => exitFullScreen()} /> : <Icon.Maximize2 className="ficon my-auto cursor-pointer" size={20} onClick={() => enterFullScreen()} />)



  return (
    <div className="create-surveys-layout-container">
      {eksModal && <EKSNotRunnigModal modal={eksModal} onClickCloseEKSModal={() => navigate(-1)} />}
      {true && <LoadingModal modal={creatingModal} setModal={setCreatingModal} text={loaderText} />}
      {submitted && (
        <SurveyFormConfirmation
          modal={submitted}
          header={props.assignment ? "Assignment Submited Successfully" : "Project Submited Successfully"}
          text={props.assignment ? "Your assignment is being evaluated" : "Your project is being evaluated"}
          onClick={() => setSubmitted(false)}
          redirect={() => {
            navigate(!props.assignment ? `/my_projects/view_project/submit/${id}/${instanceId}` : `/my_assignments/view_assignment/submit/${id}/${instanceId}`);
          }}
        />
      )}
      <div className="create-survey-layout-header-container submit-project-header-container">
        <div>
          <h2 id={`${getHeader(path.pathname)}`} className={`title-2 submit-project-layout-header`}>
            {getHeader(path.pathname)} {getProjectName()}
          </h2>
          {createPath(
            path,
            props.assignment ? assignment_details.name : projectDetails.name,
            props.assignment ? "Individual Assignment" : "Individual Project"
          )}
        </div>
        <ButtonPrimary
          id='btn_instructions'
          title="Instructions"
          backgroundColor="blue-blue"
          onClick={() => {
            setOpenInstructions(true);
          }}
        />
      </div>

      <div className="iframe-container" ref={iframeRef}>
        <div className="project-code-online-wrapper position-relative h-100 w-100">
          <div className="project-code-online-iframe-container2 h-100 w-100">
            {modalPointer && (
              <iframe
                id={`code_iframe`}
                src={codeServerUrl}
                frameBorder="0"
                allow="https://*.mycareernext.com"
                className="project-code-online-iframe"
              ></iframe>
            )}
          </div>
          <div
            className="position-absolute d-flex justify-content-end align-items-end"
            style={{
              width: "16px",
              height: "16px",
              top: "14px",
              right: "12px",
            }}
          > {getICON()}</div>
        </div>
      </div>
      {/* <div className="project-code-online-wrapper">
        <div className="project-code-online-iframe-container">
          {modalPointer && (
            <iframe
              id={`code_iframe`}
              src={codeServerUrl}
              frameBorder="0"
              className="project-code-online-iframe"
            ></iframe>
          )}
        </div>
      </div> */}
      <div className="question-container-footer submit-project-container-footer ">
        <div className="question-share-button-container project-online-button-container">
          <ButtonSecondaryOutlined
            id='back_btn'
            backImage={back}
            title="back"
            backgroundColor="blue-blue"
            onClick={() => {
              navigate(!props.assignment ? `/my_projects/view_project/submit/${id}/${instanceId}` : `/my_assignments/view_assignment/submit/${id}/${instanceId}`);
            }}
          />
          {openInstructions && (
            <ProjectInstructionsModal
              assignment={props.assignment}
              modal={openInstructions}
              setModal={setOpenInstructions}
            />
          )}
          <ButtonSecondary
            id="btn_save"
            title="Save"
            backgroundColor="blue-blue"
            onClick={() => {
              dispatch(setUploadTab("code")).then(() => {
                setShowLoader(true);
                dispatch(setProjectInstanceId(null));
                setLoaderText("Uploading Code");
                setCreatingModal(true);
                dispatch(
                  deleteCodeServer({
                    codeserverId: codeserverId,
                    id: id,
                  })
                ).then((res) => {
                  if (res) {
                    dispatch(saveCodeServerData(res.data.response.file_path));
                    setCreatingModal(false);
                    navigate(!props.assignment ? `/my_projects/view_project/submit/${id}/${instanceId}` : `/my_assignments/view_assignment/submit/${id}/${instanceId}`);
                  }
                });
              });
            }}
          />
        </div>
      </div>
    </div>
  );
}
