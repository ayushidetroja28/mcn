import axios from "axios";
import { useEffect, useRef, useState } from "react";
import * as Icon from "react-feather";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import back from "../../../assets/images/survey/left-arrow-blue.png";
import {
  ButtonPrimary,
  ButtonSecondary,
  ButtonSecondaryOutlined
} from "../../../components/Buttons/Buttons";
import ProjectInstructionsModal from "../../../components/Modal/ProjectInstaructionsModal";
import { createPath } from "../../../components/Survey/utilities/helpers";
import { getAssignmentInstance, submitAssignment } from "../../../services/slices/assignmentSlice";
import { getSignedURLApi } from "../../../services/slices/profileSlice";
import {
  getProjectInstance,
  saveDiagramData,
  setProjectInstanceId,
  setUploadTab,
  submitProject
} from "../../../services/slices/projectSlice";
import { readFileAsync } from "../../../utils/utils";
import LoadingModal from "../../ResumeInterview/Modal/LoadingModal";
import "../SubmitProject/SubmitProject.scss";
import AddDocumentNameModal from "./AddDocumentNameModal";
import ConfirmModal from "./ConfirmModal";
import "./ProjectDocumentOnline.scss";
import ReactQuill from "react-quill";

export default function ProjectDocumentOnline(props) {
  const { projectDetails, documentData } = useSelector((state) => state.project);
  const { assignment_details } = useSelector((state) => state.assignment);
  const [creatingModal, setCreatingModal] = useState(true);
  const [loaderText, setLoaderText] = useState("Setting up the diagramming tool");//Initializing the Draw.io environment.
  const [modal, setModal] = useState(false);
  const [modal2, setModal2] = useState(false);
  const [openInstructions, setOpenInstructions] = useState(false);
  const [isFullScreen, setISFullScreen] = useState(false);
  let path = useLocation();
  const { id, instanceId, index } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const iframeRef = useRef(null);
  const [dummyPayload, setDummyPayload] = useState();
  const getNameOfFile = (name) => {
    let res = name?.split("/");
    let data = res[res?.length - 1]?.split("-");
    return data[data?.length - 1].replaceAll(".docs", "");
  };
  const [value, setValue] = useState('');
  const quillRef = useRef(null);
  const [documentName, setDocumentName] = useState(index ? getNameOfFile(documentData[index]) : "");

  useEffect(() => {
    const timer = setTimeout(() => {
      setCreatingModal(false)
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const getProjectName = () => {
    if (props.assignment) {
      return " - " + assignment_details?.name;
    } else {
      return " - " + projectDetails?.name;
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
    if (props.assignment) {
      dispatch(getAssignmentInstance(instanceId)).then((res2) => {
        let mainRes = res2?.data?.response;
        setDummyPayload({
          "image_urls": mainRes?.images_list,
          "video_urls": mainRes?.videos_list,
          "links": mainRes?.links_list,
          "code_online": mainRes?.code_online,
          "documents": mainRes?.documents_list
        })
        console.log("------mainRes---------", mainRes);

        if (index) {
          axios.get(documentData[index], null).then((res) => {
            if (res.status === 200) {
              setValue(res.data);
            } else {
              setValue("")
            }
          })
        } else {
          setValue("")
        }
      });
    } else {
      dispatch(getProjectInstance(instanceId)).then((res2) => {
        let mainRes = res2?.data?.response;
        setDummyPayload({
          "image_urls": mainRes?.images_list,
          "video_urls": mainRes?.videos_list,
          "links": mainRes?.links_list,
          "code_online": mainRes?.code_online,
          "documents": mainRes?.documents_list
        })

        console.log("------mainRes-------", mainRes);

        if (index) {
          axios.get(documentData[index], null).then((res) => {
            if (res.status === 200) {
              setValue(res.data);
            } else {
              setValue("")
            }
          })
        } else {
          setValue("")
        }
      });
    }

  }, []);


  const clickOnSaveXML = () => {
    setModal2(false);
    dispatch(setUploadTab("quill_document")).then(async () => {
      dispatch(setProjectInstanceId(null));
      setLoaderText("Uploading Document");
      setCreatingModal(true);
      let recordedChunks = [];
      recordedChunks.push(value);

      const recordedBlob = new Blob(recordedChunks, { type: "application/docs" });
      const jsonFile = new File([recordedBlob], `${documentName}.docs`, {
        type: "application/docs",
      });
      const fileContent = await readFileAsync(jsonFile);

      dispatch(getSignedURLApi({ filename: jsonFile?.name || "quill_document.docs", tag: "projects" })).then((res) => {
        let url = res?.data?.response?.generated_url;
        if (res?.data?.statusCode === 200) {
          axios.put(url, fileContent, {
            headers: {
              "Content-Type": "application/octet-stream",
            },
          }).then(() => {
            let a = [...documentData];
            if (index) {
              a[index] = url.split("?")[0];
            } else {
              a.push(url.split("?")[0]);
            }

            let mainDocument = [];
            if (dummyPayload?.documents?.length > 0) {
              dummyPayload.documents.map((item, i) => {
                if (item?.type === "document") {
                  mainDocument.push({ type: "document", link: item?.link });
                } else if (item?.type === "ppt") {
                  mainDocument.push({ type: "ppt", link: item?.link });
                } else if (item?.type === "diagram") {
                  mainDocument.push({ type: "diagram", link: item?.link });
                }
              })
            }
            a.map((item, i) => {
              mainDocument.push({ type: "quill_document", link: item });
            })
            let payload = {
              "status": "Ongoing",
              "image_urls": dummyPayload?.image_urls || [],
              "video_urls": dummyPayload?.video_urls || [],
              "links": dummyPayload?.links || [],
              "code_online": dummyPayload?.code_online || "",
              "documents": mainDocument,
            }

            if (props.assignment) {
              payload.assignment_id = assignment_details?.id;

              dispatch(submitAssignment(payload)).then(() => {
                dispatch(saveDiagramData(a));
                setCreatingModal(false);
                navigate(`/my_assignments/view_assignment/submit/${id}/${instanceId}`);
              });

            } else {
              payload.project_id = projectDetails?.id;

              dispatch(submitProject(payload)).then(() => {
                dispatch(saveDiagramData(a));
                setCreatingModal(false);
                navigate(`/my_projects/view_project/submit/${id}/${instanceId}`);
              });

            }

          }).catch((error) => {
            console.error("Error uploading file to S3:", error);
          });
        }
      });

    });
  }

  const onClickYes = () => {
    navigate(!props.assignment ? `/my_projects/view_project/submit/${id}/${instanceId}` : `/my_assignments/view_assignment/submit/${id}/${instanceId}`);
  }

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


  const exitFullScreen = (p) => {
    if (p === "exit") {
      setISFullScreen(false);
      if (document?.exitFullscreen) {
        document?.exitFullscreen();
      } else if (document?.mozCancelFullScreen) { /* Firefox */
        document?.mozCancelFullScreen();
      } else if (document?.webkitExitFullscreen) { /* Chrome, Safari and Opera */
        document?.webkitExitFullscreen();
      } else if (document?.msExitFullscreen) { /* IE/Edge */
        document?.msExitFullscreen();
      }
    } else {
      if (isFullScreen) {
        setISFullScreen(false);
        if (document?.exitFullscreen) {
          document?.exitFullscreen();
        } else if (document?.mozCancelFullScreen) { /* Firefox */
          document?.mozCancelFullScreen();
        } else if (document?.webkitExitFullscreen) { /* Chrome, Safari and Opera */
          document?.webkitExitFullscreen();
        } else if (document?.msExitFullscreen) { /* IE/Edge */
          document?.msExitFullscreen();
        }
      }
    }
  };

  const getICON = () => (isFullScreen ? <Icon.Minimize2 className="ficon my-auto cursor-pointer" size={20} onClick={() => exitFullScreen()} /> : <Icon.Maximize2 className="ficon my-auto cursor-pointer" size={20} onClick={() => enterFullScreen()} />)


  // Toolbar configuration
  const modules = {
    toolbar: [
      [{ header: [1, 2, 3, 4, 5, 6, false] }], // Heading levels
      [{ font: [] }], // Font family
      [{ size: ['small', 'normal', 'large', 'huge'] }], // Font sizes
      ['bold', 'italic', 'underline', 'strike'], // Text formatting
      [{ align: ['', 'center', 'right', 'justify'] }], // Text alignment
      [{ list: 'ordered' }, { list: 'bullet' }], // Lists
      ['link', 'image'], // Link and image
      ['blockquote', 'code-block'], // Blockquote and code block
      [{ color: [] }, { background: [] }], // Font color and background color
      ['clean'], // Remove formatting
    ],
  };

  // Allowed formats
  const formats = [
    'header',
    'font',
    'size',
    'bold', 'italic', 'underline', 'strike',
    'align',
    'list', 'bullet',
    'link', 'image',
    'blockquote', 'code-block',
    'color', 'background',

  ];

  return (
    <div className="create-surveys-layout-container">
      {/* {true && <LoaderModal text={loaderText} modal={creatingModal} />} */}
      {true && <LoadingModal modal={creatingModal} setModal={setCreatingModal} text={loaderText} />}
      {modal && <ConfirmModal show={modal} onHide={() => setModal(false)} onClickYes={onClickYes} />}
      {modal2 && <AddDocumentNameModal show={modal2} onHide={() => setModal2(false)} onClickYes={clickOnSaveXML} setDocumentName={setDocumentName} documentName={documentName} />}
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
            <div style={{ height: 'calc(100% - 60px)' }}>
              <ReactQuill ref={quillRef} theme="snow" value={value} onChange={setValue} modules={modules}
                formats={formats} style={{ height: '100%' }} />
            </div>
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
          <ButtonSecondary
            id='save_btn'
            // backImage={back}
            title="SAVE"
            backgroundColor="blue-blue"
            onClick={() => {
              index ? clickOnSaveXML() : setModal2(true)
            }}
          />
          {openInstructions && (
            <ProjectInstructionsModal
              assignment={props.assignment}
              modal={openInstructions}
              setModal={setOpenInstructions}
            />
          )}

        </div>
      </div>

    </div>
  );
}
