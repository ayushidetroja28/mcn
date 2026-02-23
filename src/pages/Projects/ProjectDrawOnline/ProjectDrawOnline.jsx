import axios from "axios";
import { useEffect, useRef, useState } from "react";
import * as Icon from "react-feather";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import back from "../../../assets/images/survey/left-arrow-blue.png";
import {
  ButtonPrimary,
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
import AddDiagramNameModal from "./AddDiagramNameModal";
import ConfirmModal from "./ConfirmModal";
import "./ProjectDrawOnline.scss";

export default function ProjectDrawOnline(props) {
  const { projectDetails, diagramData } = useSelector((state) => state.project);
  const { assignment_details } = useSelector((state) => state.assignment);
  const [creatingModal, setCreatingModal] = useState(true);
  const [codeServerUrl, setCodeServerUrl] = useState("https://embed.diagrams.net/?embed=1&proto=json");
  const [loaderText, setLoaderText] = useState("Setting up the diagramming tool");//Initializing the Draw.io environment.
  const [modal, setModal] = useState(false);
  const [modal2, setModal2] = useState(false);
  const [xml, setXMLUpdateData] = useState("");
  const [openInstructions, setOpenInstructions] = useState(false);
  const [xmlData, setXMLData] = useState(null);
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
    return data[data?.length - 1].replaceAll(".xml", "");
  };

  const [diagramName, setDiagramName] = useState(index ? getNameOfFile(diagramData[index]) : "");

  const emptyXml = `<mxfile host="embed.diagrams.net" modified="2024-06-04T12:04:11.177Z" agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36" version="24.4.13" etag="LxyQWm205soOmQmXO-2O" type="embed">
  <diagram name="Page-1" id="0">
    <mxGraphModel dx="0" dy="0" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="850" pageHeight="1100" math="0" shadow="0">
      <root>
        <mxCell id="0" />
        <mxCell id="1" parent="0" />
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>`;

  useEffect(() => {
    const timer = setTimeout(() => {
      setCreatingModal(false)
    }, 5000);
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
        if (index) {
          axios.get(diagramData[index], null).then((res) => {
            if (res.status === 200) {
              setXMLData(res.data);
            } else {
              setXMLData(emptyXml)
            }
          })
        } else {
          setXMLData(emptyXml)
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
        if (index) {
          axios.get(diagramData[index], null).then((res) => {
            if (res.status === 200) {
              setXMLData(res.data);
            } else {
              setXMLData(emptyXml)
            }
          })
        } else {
          setXMLData(emptyXml)
        }
      });
    }

  }, []);

  useEffect(() => {
    const receiveMessage = (event) => {
      if (event.origin !== 'https://embed.diagrams.net') {
        return;
      }
      const iframe = document.getElementById('embed-diagram');

      if (event.data === '{"event":"init"}') {

        iframe.contentWindow.postMessage(JSON.stringify({
          config: {
            libraries: false,
            toolbar: ['zoomIn', 'zoomOut', 'print', 'download', 'export', 'image'],
            menubar: false,
            sidebar: false
          },
          action: 'load',
          autosave: 1,
          xml: xmlData,
          exit: 0,
          saveAndExit: 0,
          modified: '1'
        }), '*');
      } else if (event.data === 'ready') {
        iframe.contentWindow.postMessage(JSON.stringify({
          action: 'load',
          autosave: 1,
          xml: '<mxfile><diagram name="Page-1">7Vtbc6...</diagram></mxfile>'
        }), '*');
      } else if (event.data.startsWith('{"event":"save",')) {
        let data = JSON.parse(event.data);
        console.log('Diagram saved:', data.xml);
        exitFullScreen("exit");
        setXMLUpdateData(data.xml);
        setModal2(true);
      } else if (event.data === 'export') {
        iframe.contentWindow.postMessage(JSON.stringify({
          action: 'export',
          format: 'png',
          scale: 1
        }), '*');
      } else if (event.data.startsWith('{"event":"exit",')) {
        exitFullScreen("exit");
        setModal(true);
      }
    };

    window.addEventListener('message', receiveMessage);

    return () => {
      window.removeEventListener('message', receiveMessage);
    };
  }, [xmlData]);

  const clickOnSaveXML = () => {
    setModal2(false);
    dispatch(setUploadTab("drawio")).then(async () => {
      dispatch(setProjectInstanceId(null));
      setLoaderText("Uploading Diagram");
      setCreatingModal(true);
      let recordedChunks = [];
      recordedChunks.push(xml);

      const recordedBlob = new Blob(recordedChunks, { type: "application/xml" });
      const jsonFile = new File([recordedBlob], `${diagramName}.xml`, {
        type: "application/xml",
      });
      const fileContent = await readFileAsync(jsonFile);

      dispatch(getSignedURLApi({ filename: jsonFile?.name || "diagram.xml", tag: "projects", })).then((res) => {
        let url = res?.data?.response?.generated_url;
        if (res?.data?.statusCode === 200) {
          axios.put(url, fileContent, {
            headers: {
              "Content-Type": "application/octet-stream",
            },
          }).then(() => {
            let a = [...diagramData];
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
                } else if (item?.type === "quill_document") {
                  mainDocument.push({ type: "quill_document", link: item?.link });
                }
              })
            }
            a.map((item, i) => {
              mainDocument.push({ type: "diagram", link: item });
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


  return (
    <div className="create-surveys-layout-container">
      {/* {true && <LoaderModal text={loaderText} modal={creatingModal} />} */}
      {true && <LoadingModal modal={creatingModal} setModal={setCreatingModal} text={loaderText} />}
      {modal && <ConfirmModal show={modal} onHide={() => setModal(false)} onClickYes={onClickYes} />}
      {modal2 && <AddDiagramNameModal show={modal2} onHide={() => setModal2(false)} onClickYes={clickOnSaveXML} setDiagramName={setDiagramName} diagramName={diagramName} />}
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
            {xmlData && (
              <iframe
                id={`embed-diagram`}
                title="Diagrams.net"
                src={codeServerUrl}
                frameBorder="0"
                className="project-code-online-iframe2"
              // allowFullScreen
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

        </div>
      </div>

    </div>
  );
}
