import { useState } from "react";
import ProjectUploadButton from "../../../components/ProjectUploadButton/ProjectUploadButton";
import "./SubmitProject.scss";
import ProjectAddLinks from "../../../components/ProjectAddLinks/ProjectAddLinks";
import {
  ButtonPrimary,
  ButtonSecondary,
} from "../../../components/Buttons/Buttons";
import SurveyFormConfirmation from "../../../components/SurveyFormConfirmation/SurveyFormConfirmation";
import { createPath } from "../../../components/Survey/utilities/helpers";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import {
  assignProject,
  getFileUploadURL,
  getProjectDetails,
  getProjectInstance,
  projectSavePointer,
  saveCodeServerData,
  saveDiagramData,
  saveDocumentData,
  saveProject,
  saveProjectToServer,
  setUploadTab,
  setViewProjectPointer,
  submitProject,
} from "../../../services/slices/projectSlice";
import UploadedProjectFiles from "../../../components/UploadedProjectFiles/UploadedProjectFiles";
import { useSelector } from "react-redux";
import { assignAssignment, getAssignmentDetail, getAssignmentInstance, saveAssignmentToServer, submitAssignment } from "../../../services/slices/assignmentSlice";
import { Loader } from "../../../components";
import { useEffect } from "react";
import EnvSelectionModal from "./EnvSelectionModal";

export default function SubmitProject(props) {
  const {
    projectDetails,
    projectSaved,
    pastProjectInstance,
    projectDuration,
    codeServerData,
    projectInstanceId,
    diagramData,
    documentData
  } = useSelector((state) => state.project);
  const { assignment_details, pastAssignmentInstance } = useSelector((state) => state.assignment);
  const [images, setImages] = useState([]);
  const [videos, setVideos] = useState([]);
  const [links, setLinks] = useState([]);
  const [code_zip, setCode_zip] = useState([]);
  const [linkModal, setLinkModal] = useState(false);
  const [submitModal, setSubmitModal] = useState(false);
  const [showLoader, setShowLoader] = useState(false);
  const [zip, setZip] = useState([]);
  const [ppt, setPPT] = useState([]);
  const [codeOnlineZip, setCodeOnlineZip] = useState(null);
  const [diagram, setDiagram] = useState([]);
  const [quillDocument, setQuillDocument] = useState([]);
  console.log("-----pastProjectInstance---------", pastProjectInstance);

  useEffect(() => {
    if (pastProjectInstance?.id && projectSaved) {
      setImages(pastProjectInstance?.images_list ? pastProjectInstance?.images_list : [])
      setVideos(pastProjectInstance?.videos_list ? pastProjectInstance?.videos_list : [])
      setLinks(pastProjectInstance?.links_list ? pastProjectInstance?.links_list : [])
      setCode_zip(pastProjectInstance?.code_zip ? pastProjectInstance?.code_zip : [])
      if (pastProjectInstance?.documents_list?.length > 0) {
        let document = [];
        let ppt = [];
        let diagram = [];
        let quill_document = [];
        pastProjectInstance?.documents_list?.map((item) => {
          if (item?.type === "document") {
            document.push(item?.link || []);
          } else if (item?.type === "ppt") {
            ppt.push(item?.link || []);
          } else if (item?.type === "diagram") {
            diagram.push(item?.link || []);
          } else if (item?.type === "quill_document") {
            quill_document.push(item?.link || []);
          }
        })
        setZip(document);
        setPPT(ppt);
        setDiagram(diagram);
        setQuillDocument(quill_document);
      }
    }
    if (pastAssignmentInstance?.id && projectSaved) {
      setImages(pastAssignmentInstance?.images_list ? pastAssignmentInstance?.images_list : [])
      setVideos(pastAssignmentInstance?.videos_list ? pastAssignmentInstance?.videos_list : [])
      setLinks(pastAssignmentInstance?.links_list ? pastAssignmentInstance?.links_list : [])
      setCode_zip(pastAssignmentInstance?.code_zip ? pastAssignmentInstance?.code_zip : [])
      if (pastAssignmentInstance?.documents_list?.length > 0) {
        let document = [];
        let ppt = [];
        let diagram = [];
        let quill_document = [];
        pastAssignmentInstance?.documents_list?.map((item) => {
          if (item?.type === "document") {
            document.push(item?.link || []);
          } else if (item?.type === "ppt") {
            ppt.push(item?.link || []);
          } else if (item?.type === "diagram") {
            diagram.push(item?.link || []);
          } else if (item?.type === "quill_document") {
            quill_document.push(item?.link || []);
          }
        })
        setZip(document);
        setPPT(ppt);
        setDiagram(diagram);
        setQuillDocument(quill_document);
      }
    }
  }, [pastProjectInstance, pastAssignmentInstance])

  useEffect(() => {
    if (pastProjectInstance?.id) {
      setCodeOnlineZip(pastProjectInstance?.code_online ? pastProjectInstance?.code_online : pastProjectInstance?.code_zip ? pastProjectInstance?.code_zip : null)
    }
    if (pastAssignmentInstance?.id) {
      setCodeOnlineZip(pastAssignmentInstance?.code_online ? pastAssignmentInstance?.code_online : pastAssignmentInstance?.code_zip ? pastAssignmentInstance?.code_zip : null)
    }
  }, [pastProjectInstance, pastAssignmentInstance])

  useEffect(() => {
    if (diagramData !== null) {
      setDiagram(diagramData);
    }
  }, [diagramData])

  useEffect(() => {
    if (documentData !== null) {
      setQuillDocument(documentData);
    }
  }, [documentData])

  let path = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  const { id, instanceId } = useParams();
  const [dataLoaded, setDataLoaded] = useState(false);
  const [modal, setModal] = useState(false);
  const [env, setEnv] = useState();

  const removeItem = (type, index) => {
    if (type === "images") {
      setImages((p) => {
        let tmp = [...p];
        let first = tmp.slice(0, index);
        let second = tmp.slice(index + 1);
        return [...first, ...second];
      });
    }
    if (type === "videos") {
      setVideos((p) => {
        let tmp = [...p];
        let first = tmp.slice(0, index);
        let second = tmp.slice(index + 1);
        return [...first, ...second];
      });
    }
    if (type === "links") {
      setLinks((p) => {
        let tmp = [...p];
        let first = tmp.slice(0, index);
        let second = tmp.slice(index + 1);
        return [...first, ...second];
      });
    }
    if (type === "zip") {
      setZip((p) => {
        let tmp = [...p];
        let first = tmp.slice(0, index);
        let second = tmp.slice(index + 1);
        return [...first, ...second];
      });
    }
    if (type === "ppt") {
      setPPT((p) => {
        let tmp = [...p];
        let first = tmp.slice(0, index);
        let second = tmp.slice(index + 1);
        return [...first, ...second];
      });
    }
    if (type === "drawio") {
      setDiagram((p) => {
        let tmp = [...p];
        let first = tmp.slice(0, index);
        let second = tmp.slice(index + 1);
        return [...first, ...second];
      });
    }
    if (type === "quill_document") {
      setQuillDocument((p) => {
        let tmp = [...p];
        let first = tmp.slice(0, index);
        let second = tmp.slice(index + 1);
        return [...first, ...second];
      });
    }
    if (type === "zip2") {
      setCode_zip([]);
    }
  };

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

  const handleSubmit = (task) => {
    setShowLoader(true);
    let imageUpload = [];
    let imageUploadSec = [];
    let videoUpload = [];
    let videoUploadSec = [];
    let zipUpload = [];
    let zipUploadSec = [];
    let pptUpload = [];
    let pptUploadSec = [];
    let diagramUpload = [];
    let diagramUploadSec = [];
    let codeUpload = [];
    let codeUploadSec = [];
    let quillDocumentUpload = [];
    let quillDocumentUploadSec = [];
    images?.forEach((image) => {
      let image_tmp = {};
      image_tmp.tag = props.assignment ? "assignments" : "projects";
      image_tmp.filename = image.name;
      image_tmp.type = "image";
      if (typeof image === "string" && image.includes("https")) {
        imageUploadSec.push(image);
      } else {
        image_tmp.content = image.base64upload;
        imageUpload.push(image_tmp);
      }
    });
    videos?.forEach((video) => {
      let video_tmp = {};
      video_tmp.tag = props.assignment ? "assignments" : "projects";
      video_tmp.filename = video.name;
      video_tmp.type = "video";
      if (typeof video === "string" && video.includes("https")) {
        videoUploadSec.push(video);
      } else {
        video_tmp.content = video.base64upload;
        videoUpload.push(video_tmp);
      }
    });
    zip?.forEach((file) => {
      let zip_tmp = {};
      zip_tmp.tag = props.assignment ? "assignments" : "projects";
      zip_tmp.filename = file.name;
      zip_tmp.type = "file";
      if (typeof file === "string" && file.includes("https")) {
        zipUploadSec.push(file);
      } else {
        zip_tmp.content = file.base64upload;
        zipUpload.push(zip_tmp);
      }
    });
    ppt?.forEach((file) => {
      let ppt_tmp = {};
      ppt_tmp.tag = props.assignment ? "assignments" : "projects";
      ppt_tmp.filename = file.name;
      ppt_tmp.type = "file";
      if (typeof file === "string" && file.includes("https")) {
        pptUploadSec.push(file);
      } else {
        ppt_tmp.content = file.base64upload;
        pptUpload.push(ppt_tmp);
      }
    });
    diagram?.forEach((file) => {
      let diagram_tmp = {};
      diagram_tmp.tag = props.assignment ? "assignments" : "projects";
      diagram_tmp.filename = file.name;
      diagram_tmp.type = "file";
      if (typeof file === "string" && file.includes("https")) {
        diagramUploadSec.push(file);
      } else {
        diagram_tmp.content = file.base64upload;
        diagramUpload.push(diagram_tmp);
      }
    });
    quillDocument?.forEach((file) => {
      let quill_document_tmp = {};
      quill_document_tmp.tag = props.assignment ? "assignments" : "projects";
      quill_document_tmp.filename = file.name;
      quill_document_tmp.type = "file";
      if (typeof file === "string" && file.includes("https")) {
        quillDocumentUploadSec.push(file);
      } else {
        quill_document_tmp.content = file.base64upload;
        quillDocumentUpload.push(quill_document_tmp);
      }
    });
    // code file
    if (code_zip) {
      let zip_tmp = {};
      zip_tmp.tag = props.assignment ? "assignments" : "projects";
      zip_tmp.filename = code_zip?.[0]?.name;
      zip_tmp.type = "file";
      if (
        typeof code_zip === "string" &&
        (code_zip?.[0]?.includes("https") || code_zip?.includes("https"))
      ) {
        codeUploadSec.push(code_zip);
      } else {
        zip_tmp.content = code_zip?.[0]?.base64upload;
        codeUpload.push(zip_tmp);
      }
    }
    dispatch(getFileUploadURL({ uploads: imageUpload, })).then((response) => {
      dispatch(getFileUploadURL({ uploads: videoUpload, })).then((resp) => {
        dispatch(getFileUploadURL({ uploads: codeUpload, })).then((res) => {
          dispatch(getFileUploadURL({ uploads: zipUpload, })).then((res2) => {
            dispatch(getFileUploadURL({ uploads: pptUpload, })).then((pptRes) => {
              dispatch(getFileUploadURL({ uploads: quillDocumentUpload, })).then((quillDocRes) => {
                dispatch(getFileUploadURL({ uploads: diagramUpload, })).then((diagramRes) => {
                  let payload = {
                    status: "Done",
                    image_urls: [...imageUploadSec],
                    video_urls: [...videoUploadSec],
                    links: links,
                    code_zip: [...codeUploadSec],
                    code_online: codeServerData ? codeServerData : "",
                  };
                  if (response.data.payload?.length) {
                    payload.image_urls = [
                      ...response.data.payload,
                      ...imageUploadSec,
                    ];
                  }
                  if (resp.data.payload?.length) {
                    payload.video_urls = [...resp.data.payload, ...videoUploadSec];
                  }
                  let docs = [];
                  if (zipUploadSec?.length > 0) {
                    zipUploadSec.map((item) => docs.push({ type: "document", link: item }))
                  }
                  if (res2.data.payload?.length > 0) {
                    res2.data.payload?.map((item) => docs.push({ type: "document", link: item }))
                  }
                  if (pptUploadSec?.length > 0) {
                    pptUploadSec.map((item) => docs.push({ type: "ppt", link: item }))
                  }
                  if (pptRes.data.payload?.length > 0) {
                    pptRes.data.payload?.map((item) => docs.push({ type: "ppt", link: item }))
                  }
                  if (diagramUploadSec?.length > 0) {
                    diagramUploadSec.map((item) => docs.push({ type: "diagram", link: item }))
                  }
                  if (diagramRes.data.payload?.length > 0) {
                    diagramRes.data.payload?.map((item) => docs.push({ type: "diagram", link: item }))
                  }
                  if (quillDocumentUploadSec?.length > 0) {
                    quillDocumentUploadSec.map((item) => docs.push({ type: "quill_document", link: item }))
                  }
                  if (quillDocRes.data.payload?.length > 0) {
                    quillDocRes.data.payload?.map((item) => docs.push({ type: "quill_document", link: item }))
                  }
                  payload.documents = docs;
                  if (res.data.payload?.length && !res.data.payload[0].error) {
                    payload.code_zip = res.data.payload[0];
                  } else {
                    payload.code_zip = codeUploadSec[0];
                  }
                  if (props.assignment) {
                    payload.assignment_id = assignment_details?.id;
                    if (pastAssignmentInstance?.cep_plan_id) {
                      payload.cep_plan_id = pastAssignmentInstance?.cep_plan_id;
                    }
                    if (task === "save") {
                      payload.status = "Ongoing";
                      dispatch(saveAssignmentToServer(payload)).then(() => {
                        setShowLoader(false);
                      });
                    } else {
                      dispatch(submitAssignment(payload)).then(() => {
                        setShowLoader(false);
                        setSubmitModal(true);
                        dispatch(saveProject({ images, videos, links, zip, diagram }));
                      });
                    }
                  } else {
                    if (pastProjectInstance?.cep_plan_id) {
                      payload.cep_plan_id = pastProjectInstance?.cep_plan_id;
                    }
                    payload.project_id = projectDetails?.id;
                    if (task === "save") {
                      payload.status = "Ongoing";
                      dispatch(saveProjectToServer(payload)).then(() => {
                        setShowLoader(false);
                      });
                    } else {
                      dispatch(submitProject(payload)).then(() => {
                        setShowLoader(false);
                        setSubmitModal(true);
                        dispatch(saveProject({ images, videos, links, zip, diagram }));
                      });
                    }
                  }
                })
              })
            })
          });
        });
      });
    });
  };

  const handleDownloadCode = async () => {
    try {
      const response = await fetch(codeOnlineZip);
      const blob = await response.blob();
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `${pastProjectInstance?.name || pastAssignmentInstance?.name}-ZIP.zip`; // Rename it
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(link.href); // Clean up
    } catch (error) {
      console.error('Download failed:', error);
    }
  }

  useEffect(() => {
    if (props.assignment) {
      dispatch(projectSavePointer(true)).then(() => {
        dispatch(getAssignmentDetail(id)).then(() => {
          if (instanceId) {
            dispatch(getAssignmentInstance(instanceId)).then((res) => {
              dispatch(saveCodeServerData(res?.data?.response?.code_online || "")).then(
                () => {
                  setDataLoaded(true);
                }
              );
            });
          } else {
            setDataLoaded(true);
          }
        });
      })
    } else {
      dispatch(projectSavePointer(true)).then(() => {
        dispatch(getProjectDetails(id)).then(() => {
          if (instanceId) {
            dispatch(getProjectInstance(instanceId)).then((res) => {
              dispatch(saveCodeServerData(res?.data?.response?.code_online)).then(
                () => {
                  setDataLoaded(true);
                }
              );
            });
          } else {
            setDataLoaded(true);
          }
        });
      })
    }
  }, []);

  const submit = () => {
    setModal(false);
    localStorage.setItem("ide_type", env);
    if (props.assignment) {
      if (projectInstanceId) {
        navigate(
          `/my_assignments/view_assignment/submit/code-online/${id}/${projectInstanceId}`
        )
      } else {
        dispatch(assignAssignment({
          "assigned_to": localStorage.getItem("user_id"),
          "due_date": projectDuration,
          "status": "Assign",
          "assigned_by": 463,
          "assignment_id": id
        })).then((res) => {
          if (res?.data?.statusCode === 200) {
            let instanceId = res?.data?.response;
            navigate(
              `/my_assignments/view_assignment/submit/code-online/${id}/${instanceId}`
            )
          }
        })
      }
    } else {
      if (projectInstanceId) {
        navigate(
          `/my_projects/view_project/submit/code-online/${id}/${projectInstanceId}`
        )
      } else {
        dispatch(assignProject({
          "assigned_to": localStorage.getItem("user_id"),
          "due_date": projectDuration,
          "status": "Assign",
          "assigned_by": 463,
          "project_id": id
        })).then((res) => {
          if (res?.data?.statusCode === 200) {
            let instanceId = res?.data?.response;
            navigate(
              `/my_projects/view_project/submit/code-online/${id}/${instanceId}`
            )
          }
        })
      }
    }
  }

  const onClickDrawDiagram = () => {
    console.log("-----projectInstanceId-------", projectInstanceId);
    dispatch(saveDiagramData(diagram));
    if (props.assignment) {
      if (projectInstanceId) {
        navigate(
          `/my_assignments/view_assignment/submit/draw-io/${id}/${projectInstanceId}`
        )
      } else {
        dispatch(assignAssignment({
          "assigned_to": localStorage.getItem("user_id"),
          "due_date": projectDuration,
          "status": "Assign",
          "assigned_by": 463,
          "assignment_id": id
        })).then((res) => {
          if (res?.data?.statusCode === 200) {
            let instanceId = res?.data?.response;
            navigate(
              `/my_assignments/view_assignment/submit/draw-io/${id}/${instanceId}`
            )
          }
        })
      }
    } else {
      if (projectInstanceId) {
        navigate(
          `/my_projects/view_project/submit/draw-io/${id}/${projectInstanceId}`
        )
      } else {
        dispatch(assignProject({
          "assigned_to": localStorage.getItem("user_id"),
          "due_date": projectDuration,
          "status": "Assign",
          "assigned_by": 463,
          "project_id": id
        })).then((res) => {
          if (res?.data?.statusCode === 200) {
            let instanceId = res?.data?.response;
            navigate(
              `/my_projects/view_project/submit/draw-io/${id}/${instanceId}`
            )
          }
        })
      }
    }
  }

  const onClickDocument = () => {
    console.log("-----projectInstanceId-------", projectInstanceId);
    dispatch(saveDocumentData(quillDocument));
    if (props.assignment) {
      if (projectInstanceId) {
        navigate(
          `/my_assignments/view_assignment/submit/document/${id}/${projectInstanceId}`
        )
      } else {
        dispatch(assignAssignment({
          "assigned_to": localStorage.getItem("user_id"),
          "due_date": projectDuration,
          "status": "Assign",
          "assigned_by": 463,
          "assignment_id": id
        })).then((res) => {
          if (res?.data?.statusCode === 200) {
            let instanceId = res?.data?.response;
            navigate(
              `/my_assignments/view_assignment/submit/document/${id}/${instanceId}`
            )
          }
        })
      }
    } else {
      if (projectInstanceId) {
        navigate(
          `/my_projects/view_project/submit/document/${id}/${projectInstanceId}`
        )
      } else {
        dispatch(assignProject({
          "assigned_to": localStorage.getItem("user_id"),
          "due_date": projectDuration,
          "status": "Assign",
          "assigned_by": 463,
          "project_id": id
        })).then((res) => {
          if (res?.data?.statusCode === 200) {
            let instanceId = res?.data?.response;
            navigate(
              `/my_projects/view_project/submit/document/${id}/${instanceId}`
            )
          }
        })
      }
    }
  }

  const editItem = (dia, index) => {
    if (dia.includes('.xml')) {
      dispatch(saveDiagramData(diagram));
    } else if (dia.includes('.docs')) {
      dispatch(saveDocumentData(quillDocument));
    }

    if (props.assignment) {
      if (projectInstanceId) {
        navigate(
          `/my_assignments/view_assignment/submit/${dia.includes('.xml') ? 'draw-io' : 'document'}/${id}/${projectInstanceId}/${index}`
        )
      } else {
        dispatch(assignAssignment({
          "assigned_to": localStorage.getItem("user_id"),
          "due_date": projectDuration,
          "status": "Assign",
          "assigned_by": 463,
          "assignment_id": id
        })).then((res) => {
          if (res?.data?.statusCode === 200) {
            let instanceId = res?.data?.response;
            navigate(
              `/my_assignments/view_assignment/submit/${dia.includes('.xml') ? 'draw-io' : 'document'}/${id}/${instanceId}/${index}`
            )
          }
        })
      }
    } else {
      if (projectInstanceId) {
        navigate(
          `/my_projects/view_project/submit/${dia.includes('.xml') ? 'draw-io' : 'document'}/${id}/${projectInstanceId}/${index}`
        )
      } else {
        dispatch(assignProject({
          "assigned_to": localStorage.getItem("user_id"),
          "due_date": projectDuration,
          "status": "Assign",
          "assigned_by": 463,
          "project_id": id
        })).then((res) => {
          if (res?.data?.statusCode === 200) {
            let instanceId = res?.data?.response;
            navigate(
              `/my_projects/view_project/submit/${dia.includes('.xml') ? 'draw-io' : 'document'}/${id}/${instanceId}/${index}`
            )
          }
        })
      }
    }
  }

  return (
    <div className="create-surveys-layout-container">
      {showLoader && <Loader />}
      {modal && <EnvSelectionModal modal={modal} submit={submit} setEnv={setEnv} env={env} setModal={setModal} />}
      {dataLoaded && (
        <>
          <div className="create-survey-layout-header-container submit-project-header-container">
            <div>
              <h2 id={getHeader(path.pathname)} className={`title-2 submit-project-layout-header`}>
                {getHeader(path.pathname)} {getProjectName()}
              </h2>
              {createPath(
                path,
                props.assignment
                  ? assignment_details.name
                  : projectDetails?.name,
                "Individual Project"
              )}
            </div>
            <ButtonPrimary
              id='instructions'
              title="Instructions"
              backgroundColor="blue-blue"
              onClick={() => {
                dispatch(setViewProjectPointer(true)).then(() => {
                  props.assignment
                    ? navigate(`/my_assignments/view_assignment/${id}`)
                    : navigate(`/my_projects/view_project/${id}`);
                });
              }}
            />
          </div>
          <div className="survey-layout-outlet-container" style={{ marginBottom: '8rem' }}>
            <div className="submit-project-container">
              {submitModal && (
                <SurveyFormConfirmation
                  modal={submitModal}
                  header={`${props.assignment ? "Assignment" : "Project"
                    } Submited Sucessfully`}
                  text={`Your ${props.assignment ? "assignment" : "project"
                    } is being evaluated`}
                  onClick={() => setSubmitModal(false)}
                  redirect={() => {
                    if (props.assignment) {
                      if (location.pathname.includes("my_assignments")) {
                        navigate(`/my_assignments/submitted_assignment/${id}`);
                      } else {
                        navigate(
                          `/recommended_assignments/submitted_assignment/${id}`
                        );
                      }
                    } else {
                      if (location.pathname.includes("my_projects")) {
                        navigate(`/my_projects/submitted_project/${id}`);
                      } else {
                        navigate(`/recommended_projects/submitted_project/${id}`);
                      }
                    }
                  }}
                />
              )}
              <div className="submit-project-top-wrapper">
                <div className="submit-project-wrapper">
                  {linkModal && (
                    <ProjectAddLinks
                      links
                      show={linkModal}
                      handleClose={() => setLinkModal(false)}
                      add={(data) =>
                        setLinks((p) => {
                          let tmp = [...p];
                          tmp.push(...data);
                          return tmp;
                        })
                      }
                    />
                  )}
                  <ProjectUploadButton
                    type="image"
                    onUpload={(image) => {
                      setImages((p) => {
                        let tmp = [...p];
                        tmp.push(...image);
                        return tmp;
                      });
                      dispatch(setUploadTab("images"));
                    }}
                  />
                  <ProjectUploadButton
                    type="video"
                    onUpload={(video) => {
                      setVideos((p) => {
                        let tmp = [...p];
                        tmp.push(...video);
                        return tmp;
                      });
                      dispatch(setUploadTab("videos"));
                    }}
                  />
                  <ProjectUploadButton
                    type="link"
                    onClick={() => {
                      setLinkModal(true);
                      dispatch(setUploadTab("links"));
                    }}
                  />
                  <ProjectUploadButton
                    type="zip"
                    onUpload={(zip) => {
                      setZip((p) => {
                        let tmp = [...p];
                        tmp.push(...zip);
                        return tmp;
                      });
                      dispatch(setUploadTab("documents"));
                    }}
                  />
                  <ProjectUploadButton
                    type="ppt"
                    onUpload={(ppt) => {
                      setPPT((p) => {
                        let tmp = [...p];
                        tmp.push(...ppt);
                        return tmp;
                      });
                      dispatch(setUploadTab("ppt"));
                    }}
                  />
                  <ProjectUploadButton
                    type="drawio"
                    onClick={() => onClickDrawDiagram()}
                  />
                  <ProjectUploadButton
                    type="quill_document"
                    onClick={() => onClickDocument()}
                  />
                  {(
                    <div className="submit-project-upload-code-container">
                      <ProjectUploadButton
                        type="zip2"
                        onUpload={(zip) => {
                          setCode_zip(zip);
                          dispatch(setUploadTab("code"));
                        }}
                      />
                      <span className="text-1bb">or</span>
                      <ProjectUploadButton
                        type="code"
                        onClick={() =>
                          setModal(true)
                        }
                      />
                    </div>
                  )}
                </div>
                {(images?.length !== 0 ||
                  videos?.length !== 0 ||
                  links?.length !== 0 ||
                  code_zip?.length !== 0 ||
                  codeServerData?.length !== 0 ||
                  diagram?.length !== 0 ||
                  quillDocument?.length !== 0 ||
                  ppt?.length !== 0 ||
                  zip?.length !== 0) && (
                    <UploadedProjectFiles
                      showClose
                      assignment={props.assignment}
                      header="Uploaded"
                      images={images}
                      videos={videos}
                      links={links}
                      zip={zip}
                      ppt={ppt}
                      code_zip={code_zip}
                      code_online={codeServerData}
                      diagram={diagram}
                      quill_document={quillDocument}
                      removeItem={removeItem}
                      editItem={editItem}
                    />
                  )}
              </div>
            </div>
          </div>
          {/* <div className="project-bottom">
            <div className="question-container-footer d-flex justify-content-between gap-2 fixed-bottom">
        
            </div>

          </div> */}
          <div className="project-bottom">
            <div className="fixed-bottom">
              <div className="py-3 px-5 w-100">
                <hr className="w-100 my-4" />
                <div className="d-flex justify-content-between send-request-btn">
                  <div className="exp-step-form-button">
                    <ButtonSecondary
                      disabled={
                        !images?.length &&
                        !videos?.length &&
                        !links?.length &&
                        !code_zip?.length &&
                        !zip?.length &&
                        !ppt?.length &&
                        !diagram?.length &&
                        !codeServerData
                      }
                      id='save_project_btn'
                      title={props.assignment ? "save assignment" : "save project"}
                      backgroundColor="blue-blue"
                      onClick={() => {
                        handleSubmit("save");
                      }}
                    />
                    <ButtonSecondary
                      disabled={!codeOnlineZip}
                      id='download_project_btn'
                      title={props.assignment ? "download assignment" : "download project"}
                      backgroundColor="blue-blue"
                      onClick={() => {
                        handleDownloadCode();
                      }}
                    />
                    <ButtonSecondary
                      disabled={
                        !links?.length &&
                        !zip?.length &&
                        !ppt?.length &&
                        !images?.length &&
                        !code_zip?.length &&
                        !videos?.length &&
                        !diagram?.length &&
                        !codeServerData
                      }
                      id='submit_btn'
                      title={`submit ${props.assignment ? "assignment" : "project"
                        }`}
                      backgroundColor="blue-blue"
                      onClick={() => {
                        handleSubmit("submit");
                      }}
                    />

                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
