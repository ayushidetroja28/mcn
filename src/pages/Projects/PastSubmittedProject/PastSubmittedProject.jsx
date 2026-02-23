import { useSelector } from "react-redux";
import dateImage from "../../../assets/images/survey/date-and-time@3x.png";
import percent from "../../../assets/images/survey/sale@3x.png";
import trophy from "../../../assets/images/survey/trophy-cup-silhouette@3x.png";
import ProjectCircleProgress from "../../../components/ProjectCircleProgress/ProjectCircleProgress";
import TrainingCrumbs from "../../../components/TrainingCrumbs/TrainingCrumbs";
import TrainingsCard from "../../../components/TrainingsCard/TrainingsCard";
import UploadedProjectFiles from "../../../components/UploadedProjectFiles/UploadedProjectFiles";
import "./PastSubmittedProject.css";

import parse from "html-react-parser";
import { useEffect, useRef, useState } from "react";
import Accordion from "react-bootstrap/Accordion";
import { useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { Table } from "reactstrap";
import training2 from "../../../assets/images/Photoshop-1.webp";
import training3 from "../../../assets/images/photoshop-3.jpg";
import training4 from "../../../assets/images/Photoshop-4.jpg";
import training1 from "../../../assets/images/photoshop.jpg";
import nextArrow from "../../../assets/images/survey/next-arrow.png";
import prevArrow from "../../../assets/images/survey/previous-arrow.png";
import { Loader } from "../../../components";
import { getDate } from "../../../components/Survey/utilities/helpers";
import SWOT2 from "../../../components/SWOT/SWOT2";
import { getAssignmentInstance } from "../../../services/slices/assignmentSlice";
import {
  getProjectInstance,
  saveCodeServerData,
} from "../../../services/slices/projectSlice";
import { getRecommendationTrainingApi } from "../../../services/slices/trainingSlice";

export default function PastSubmittedProject(props) {
  const { pastProjectData, pastProjectInstance, codeServerData, diagramData } = useSelector(
    (state) => state.project
  );
  const { pastAssignmentInstance } = useSelector((state) => state.assignment);
  const { id } = useParams();
  const dispatch = useDispatch();

  const [accordion, setAccordion] = useState([]);
  const [accordion2, setAccordion2] = useState([]);
  const [accordion3, setAccordion3] = useState([]);
  const [accordion4, setAccordion4] = useState([]);
  const [accordion5, setAccordion5] = useState([]);
  const [accordion6, setAccordion6] = useState([]);
  const [zip, setZip] = useState([]);
  const [ppt, setPPT] = useState([]);
  const [diagram, setDiagram] = useState([]);
  const [quillDocument, setQuillDocument] = useState([]);

  const navigate = useNavigate();

  const { getRecommendationTrainingData } = useSelector((state) => state.training);
  const [trainingData, setTrainingData] = useState([]);
  const trainingRef = useRef();
  const duration = (decimalTime) => {
    let hours = Math.floor(decimalTime);
    let minutes = Math.round((decimalTime - hours) * 60);
    return hours === 0 ? (minutes + "min") : (hours + "hrs " + minutes + "min");
  }

  useEffect(() => {
    if (getRecommendationTrainingData?.length > 0) {
      let training = [];
      getRecommendationTrainingData?.map((item) => {
        training.push(item);
      })
      setTrainingData(training);
    }
  }, [getRecommendationTrainingData])

  useEffect(() => {
    dispatch(getRecommendationTrainingApi({ activity: 'trainings' }));
  }, [])

  useEffect(() => {
    if (pastProjectInstance?.feedback_to_candidate || pastAssignmentInstance?.feedback_to_candidate) {
      let mainData = pastProjectInstance?.feedback_to_candidate || pastAssignmentInstance?.feedback_to_candidate;
      let a = [];
      if (mainData?.score_explanation) {
        a.push({ key: "Score Evalution", value: mainData?.score_explanation || "-" })
      }
      if (mainData?.ts_explanation) {
        a.push({ key: "Technical Skills", value: mainData?.ts_explanation || "-" })
      }
      if (mainData?.ra_explanation) {
        a.push({ key: "Rating Evalution", value: mainData?.ra_explanation || "-" })
      }
      if (mainData?.readability_explanation) {
        a.push({ key: "Readability", value: mainData?.readability_explanation || "-" })
      }
      if (mainData?.maintainablity_explanation) {
        a.push({ key: "Maintainability", value: mainData?.maintainablity_explanation || "-" })
      }
      if (mainData?.accuracy_explanation?.length > 0) {
        a.push({ key: "Accuracy", value: mainData?.accuracy_explanation || "-" })
      }
      if (mainData?.object_explanation) {
        a.push({ key: "Object Modeling", value: mainData?.object_explanation || "-" })
      }
      if (mainData?.code_improvement_areas?.length > 0) {
        a.push({ key: "Code Improvement Areas", value: mainData?.code_improvement_areas || "-" })
      }

      //diagram response start
      if (mainData?.diagram_elements_with_issues?.length > 0) {
        a.push({ key: "Diagram Elements Issues", value: mainData?.diagram_elements_with_issues || "-" })
      }
      if (mainData?.improvement_areas?.length > 0) {
        a.push({ key: "Improvement Areas", value: mainData?.improvement_areas || "-" })
      }
      if (mainData?.issue_resolutions?.length > 0) {
        a.push({ key: "Issue Resolutions", value: mainData?.issue_resolutions || "-" })
      }
      if (mainData?.design_explanation?.length > 0) {
        a.push({ key: "Design Explanation", value: mainData?.design_explanation || "-" })
      }
      if (mainData?.slides_with_issues?.length > 0) {
        a.push({ key: "Slide Issue", value: mainData?.slides_with_issues || "-" })
      }
      if (mainData?.slide_resolutions?.length > 0) {
        a.push({ key: "Slide Resolutions", value: mainData?.slide_resolutions || "-" })
      }
      if (mainData?.structure_explanation?.length > 0) {
        a.push({ key: "Structure Explanation", value: mainData?.structure_explanation || "-" })
      }
      //diagram response stop

      setAccordion(a);

      let b = [];
      if (mainData?.cpu_optimization || mainData?.cpu_optimization_explanation) {
        b.push({ key: "CPU Optimization", rating: mainData?.cpu_optimization || "-", value: mainData?.cpu_optimization_explanation || "-" })
      }

      if (mainData?.memory_optimization || mainData?.memory_optimization_explanatio) {
        b.push({ key: "Memory Optimization", rating: mainData?.memory_optimization || "-", value: mainData?.memory_optimization_explanation || "-" })
      }

      if (mainData?.security_rating || mainData?.security_explanation) {
        b.push({ key: "Security", rating: mainData?.security_rating || "-", value: mainData?.security_explanation || "-" })
      }

      if (mainData?.scalability || mainData?.scalability_rating || mainData?.scalability_explanation?.length > 0) {
        b.push({ key: "Scalability", rating: mainData?.scalability || mainData?.scalability_rating || "-", value: mainData?.scalability_explanation || "-" })
      }

      if (mainData?.test_coverage || mainData?.test_coverage_explanation) {
        b.push({ key: "Test Coverage", rating: mainData?.test_coverage || "-", value: mainData?.test_coverage_explanation || "-" })
      }

      if (mainData?.best_practices || mainData?.best_practices_explanation || mainData?.anti_patterns || mainData?.deprecated_practices) {
        b.push({ key: "Best Practices", rating: mainData?.best_practices, value: { main: mainData?.best_practices_explanation || null, anti_patterns: mainData?.anti_patterns || null, deprecated_practices: mainData?.deprecated_practices || null } })
      }

      //diagram/ppt response start
      if (mainData?.accessibility || mainData?.accessibility_explanation?.length > 0) {
        b.push({ key: "Accessibility", rating: mainData?.accessibility || "-", value: mainData?.accessibility_explanation || "-" })
      }
      if (mainData?.clarity || mainData?.clarity_explanation) {
        b.push({ key: "Clarity", rating: mainData?.clarity || "-", value: mainData?.clarity_explanation || "-" })
      }
      if (mainData?.completeness || mainData?.completeness_explanation) {
        b.push({ key: "Completeness", rating: mainData?.completeness || "-", value: mainData?.completeness_explanation || "-" })
      }
      if (mainData?.design_quality || mainData?.presentation_design || mainData?.design_explanation) {
        b.push({ key: "Design quality", rating: mainData?.design_quality || mainData?.presentation_design || "-", value: mainData?.design_explanation || "-" })
      }
      if (mainData?.industry_compliance || mainData?.industry_explanation?.length > 0) {
        b.push({ key: "Industry Compliance", rating: mainData?.industry_compliance || "-", value: mainData?.industry_explanation || "-" })
      }
      if (mainData?.maintainability_rating || mainData?.maintainability_explanation?.length > 0) {
        b.push({ key: "Maintainability", rating: mainData?.maintainability_rating || "-", value: mainData?.maintainability_explanation || "-" })
      }
      if (mainData?.notation_compliance || mainData?.notation_explanation) {
        b.push({ key: "Notation Compliance", rating: mainData?.notation_compliance || "-", value: mainData?.notation_explanation || "-" })
      }
      if (mainData?.professional_standards || mainData?.professional_explanation?.length > 0) {
        b.push({ key: "Professional Standards", rating: mainData?.professional_standards || "-", value: mainData?.professional_explanation || "-" })
      }
      if (mainData?.standards_compliance || mainData?.standards_explanation?.length > 0) {
        b.push({ key: "Standards Compliance", rating: mainData?.standards_compliance || "-", value: mainData?.standards_explanation || "-" })
      }
      if (mainData?.structural_organization || mainData?.structural_explanation) {
        b.push({ key: "Structural Organization", rating: mainData?.structural_organization || "-", value: mainData?.structural_explanation || "-" })
      }
      if (mainData?.technical_accuracy || mainData?.technical_explanation) {
        b.push({ key: "Technical Accuracy", rating: mainData?.technical_accuracy || "-", value: mainData?.technical_explanation || "-" })
      }
      if (mainData?.visual_hierarchy || mainData?.visual_explanation?.length > 0) {
        b.push({ key: "Visual Hierarchy", rating: mainData?.visual_hierarchy || "-", value: mainData?.visual_explanation || "-" })
      }

      if (mainData?.content_structure || mainData?.content_explanation) {
        b.push({ key: "Content Structure", rating: mainData?.content_structure || "-", value: mainData?.content_explanation || "-" })
      }
      if (mainData?.engagement_factor || mainData?.engagement_explanation) {
        b.push({ key: "Engagement Factor", rating: mainData?.engagement_factor || "-", value: mainData?.engagement_explanation || "-" })
      }
      if (mainData?.example_quality || mainData?.example_explanation) {
        b.push({ key: "Example Quality", rating: mainData?.example_quality || "-", value: mainData?.example_explanation || "-" })
      }
      if (mainData?.learning_objectives || mainData?.learning_explanation) {
        b.push({ key: "Learning Objectives", rating: mainData?.learning_objectives || "-", value: mainData?.learning_explanation || "-" })
      }
      if (mainData?.organization_rating || mainData?.organization_explanation) {
        b.push({ key: "Organization", rating: mainData?.organization_rating || "-", value: mainData?.organization_explanation || "-" })
      }
      //diagram response stop

      setAccordion2(b);

      let c = [];
      if (mainData?.code_snippet_with_issue?.length > 0) {
        c.push({ key: "Code Issues", value: mainData?.code_snippet_with_issue || "-" })
      }
      if (mainData?.code_snippet_resolution?.length > 0) {
        c.push({ key: "Code Resolution", value: mainData?.code_snippet_resolution || "-" })
      }
      setAccordion3(mainData?.code_snippet_resolution ? c : []);
      setAccordion4(mainData?.optimized_code_examples || []);

      //diagram response start
      if (mainData?.optimized_diagram_examples?.length > 0) {
        setAccordion5(mainData?.optimized_diagram_examples);
      }
      if (mainData?.optimized_slide_examples?.length > 0) {
        setAccordion6(mainData?.optimized_slide_examples);
      }

      //diagram response stop
    }
  }, [pastProjectInstance, pastAssignmentInstance])

  useEffect(() => {
    if (pastProjectInstance?.id) {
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
    if (pastAssignmentInstance?.id) {
      if (pastAssignmentInstance?.documents_list?.length > 0) {
        let document = [];
        let diagram = [];
        let ppt = [];
        let quill_document = [];
        pastAssignmentInstance?.documents_list?.map((item) => {
          if (item?.type === "document") {
            document.push(item?.link || []);
          } else if (item?.type === "diagram") {
            diagram.push(item?.link || []);
          } else if (item?.type === "ppt") {
            ppt.push(item?.link || []);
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

  let project = props.assignment
    ? pastAssignmentInstance?.name
    : pastProjectInstance?.name;
  let type = props.assignment
    ? "Individual Assignment"
    : `${pastProjectInstance?.type} Project`;
  let data = [
    {
      name: "Readability",
      name1: "Clarity",
      name2: "Clarity",
      value: "readability",
      value1: "clarity",
      value2: "clarity",
    },
    {
      name: "Maintainability",
      name1: "Completeness",
      name2: "Completeness",
      value: "maintainablity",
      value1: "completeness",
      value2: "completeness",
    },
    {
      name: "Accuracy",
      name1: "Design Quality",
      name2: "Organization Rating",
      value: "accuracy",
      value1: "design_quality",
      value2: "organization_rating",
    },
    {
      name: "Object Modeling",
      name1: "Notation Compliance",
      name2: "Presentation Design",
      value: "object_modeling",
      value1: "notation_compliance",
      value2: "presentation_design",
    },
  ];
  let trainingData2 = [
    {
      title: "Ultimate Photoshop Training: From Beginner to Pro",
      image: training1,
    },
    {
      title: "Photoshop CC 2020 MasterClass",
      image: training2,
    },
    {
      title: "Adobe Photoshop CC - Essentials Training Course",
      image: training3,
    },
    {
      title: "Ultimate Photoshop Training: From Beginner to Pro",
      image: training4,
    },
  ];

  useEffect(() => {
    if (props.assignment) {
      dispatch(getAssignmentInstance(id || props?.id)).then((res) => {
        dispatch(saveCodeServerData(res?.data?.response?.code_online || ""));
      });
    } else {
      dispatch(getProjectInstance(id || props?.id)).then((res) => {
        dispatch(saveCodeServerData(res?.data?.response?.code_online));
      });
    }
  }, []);

  return (
    <div className="past-submitted-project-container">
      {(props.assignment ? pastAssignmentInstance : pastProjectInstance) ? (
        <>
          {!props?.job && <TrainingCrumbs
            name={
              props.assignment
                ? pastAssignmentInstance?.name
                : pastProjectInstance?.name
            }
            type={type}
            to={`${props.assignment ? "/recommended_assignments" : "/recommended_projects"}`}
          />}
          <div className="submitted-project-wrapper">
            <div className="submitted-project-header-wrapper-container">
              <span className="header-1" id='details'>
                {project} - Detail{" "}
                {!props.assignment && (
                  <span id='type' className="header-1 submitted-project-wrapper-type">{`(${type || ""})`}</span>
                )}
              </span>
            </div>
            <div className="submitted-project-sub-container">
              <div className="view-project-wrapper">
                <div className="view-project-header-container past-submitted-project-header-container">
                  <h1 id='feedback_for_you' className="header-3 view-project-header-text">
                    Feedback for you
                  </h1>
                  {!(props?.assignment
                    ? pastAssignmentInstance?.feedback_to_candidate
                    : pastProjectInstance?.feedback_to_candidate) && (
                      <span id='evaluated_message' className="header-5 submitted-project-wrapper-results-status ">
                        {props?.assignment ? "Your assignment was not evaluated. Please contact the support team." : "Your project was not evaluated. Please contact the support team."}
                      </span>
                    )}
                  <div className="project-detail-date-container">
                    <img
                      id='date_image'
                      src={dateImage}
                      alt="date"
                      className="project-detail-date-image"
                    />
                    <h1 id='date_value' className="text-2 project-detail-date-text">
                      {`${getDate(
                        props.assignment
                          ? pastAssignmentInstance?.date
                          : pastProjectInstance?.date
                      )}`}
                    </h1>
                  </div>
                </div>
                <div className="view-project-lower-container">
                  {/* main container to flex for swot and graph */}
                  {(props.assignment
                    ? pastAssignmentInstance?.feedback_to_candidate
                    : pastProjectInstance?.feedback_to_candidate) && (
                      <div className="past-submitted-project-upper-container">
                        {/* graph */}
                        <div className="past-submitted-project-details-container">
                          <div className="past-submitted-project-details-upper-container">
                            <div className="past-submitted-project-detail-sub-container">
                              <div className="past-submitted-project-details-image-container">
                                <img
                                  src={trophy}
                                  alt="trophy"
                                  className="past-submitted-project-details-image"
                                />
                              </div>
                              <div className="past-submitted-project-text-container">
                                <h1 id='score' className="text-tiny-normal">Score</h1>
                                <h1 className="text-2b" id='score_Value'>
                                  {props.assignment
                                    ? (pastAssignmentInstance
                                      ?.feedback_to_candidate?.score || 0)
                                    : (pastProjectInstance?.feedback_to_candidate
                                      ?.score || 0)}
                                  / 100
                                </h1>
                              </div>
                            </div>
                            <div className="past-submitted-project-detail-sub-container">
                              <div className="past-submitted-project-details-image-container past-submitted-project-details-image-container2">
                                <img
                                  id='percent'
                                  src={percent}
                                  alt="percent"
                                  className="past-submitted-project-details-image"
                                />
                              </div>
                              <div className="past-submitted-project-text-container">
                                <h1 id='tech' className="text-tiny-normal">
                                  Technical Skills
                                </h1>
                                <h1 id='tech_Value' className="text-2b">
                                  {props.assignment
                                    ? (pastAssignmentInstance
                                      ?.feedback_to_candidate?.technical_skills || 0)
                                    : (pastProjectInstance?.feedback_to_candidate
                                      ?.technical_skills || 0)}{" "}
                                  %
                                </h1>
                              </div>
                            </div>
                          </div>
                          <div className="d-flex gap-2">
                            <div className="past-submitted-project-details-middle-container w-50">
                              <ProjectCircleProgress
                                rating={
                                  props.assignment
                                    ? (pastAssignmentInstance?.feedback_to_candidate
                                      ?.rating || 0)
                                    : (pastProjectInstance?.feedback_to_candidate
                                      ?.rating || 0)
                                }
                              />
                              <div className="past-submitted-project-details-bars">
                                {data.map((obj, index) => {
                                  return (
                                    ((!pastAssignmentInstance?.feedback_to_candidate?.[obj?.value] || !pastAssignmentInstance?.feedback_to_candidate?.[obj?.value1] || !pastAssignmentInstance?.feedback_to_candidate?.[obj?.value2] || !pastProjectInstance?.feedback_to_candidate?.[obj?.value] || !pastProjectInstance?.feedback_to_candidate?.[obj?.value1] || !pastProjectInstance?.feedback_to_candidate?.[obj?.value2]) ? <div
                                      className="past-choose-test-performance-sub-container"
                                      key={index}
                                    >
                                      <h1 id={``} className="text-3 choose-test-performance-sub-container-header">
                                        {`${props.assignment
                                          ? (pastAssignmentInstance?.feedback_to_candidate?.[obj?.value] ? obj?.name : pastAssignmentInstance?.feedback_to_candidate?.[obj?.value1] ? obj?.name1 : pastAssignmentInstance?.feedback_to_candidate?.[obj?.value2] ? obj?.name2 : data[index]?.name)
                                          : ((pastProjectInstance?.feedback_to_candidate?.[obj?.value] ? obj?.name : pastProjectInstance?.feedback_to_candidate?.[obj?.value1] ? obj?.name1 : pastProjectInstance?.feedback_to_candidate?.[obj?.value2] ? obj?.name2 : data[index]?.name))
                                          }`}
                                      </h1>
                                      <div className="choose-test-performance-sub-marks-container">
                                        <div className="choose-test-performance-filler-track">
                                          <div
                                            id={``}
                                            style={{
                                              width: `${(props.assignment
                                                ? (pastAssignmentInstance?.feedback_to_candidate?.[obj?.value] || pastAssignmentInstance?.feedback_to_candidate?.[obj?.value1] || pastAssignmentInstance?.feedback_to_candidate?.[obj?.value2] || 0) / 5
                                                : (pastProjectInstance?.feedback_to_candidate?.[obj?.value] || pastProjectInstance?.feedback_to_candidate?.[obj?.value1] || pastProjectInstance?.feedback_to_candidate?.[obj?.value2] || 0) / 5) * 100
                                                }%`,
                                            }}
                                            className="choose-test-performance-filler"
                                          ></div>
                                        </div>
                                        <h1 id={``} className="text-2 choose-test-performance-sub-container-score">
                                          {props.assignment
                                            ? pastAssignmentInstance?.feedback_to_candidate?.[obj?.value] || pastAssignmentInstance?.feedback_to_candidate?.[obj?.value1] || pastAssignmentInstance?.feedback_to_candidate?.[obj?.value2]
                                            : pastProjectInstance?.feedback_to_candidate?.[obj?.value] || pastProjectInstance?.feedback_to_candidate?.[obj?.value1] || pastProjectInstance?.feedback_to_candidate?.[obj?.value2] || 0}
                                        </h1>
                                      </div>
                                    </div> : <></>)
                                  );
                                })}
                              </div>
                            </div>
                            <div className="past-submitted-project-details-lower-container w-50">
                              <h1 id={``} className="text-2b">
                                {props.assignment
                                  ? pastAssignmentInstance?.feedback_to_candidate?.summary
                                  : pastProjectInstance?.feedback_to_candidate?.summary}
                              </h1>
                            </div>
                          </div>
                        </div>
                        {/* swot */}
                      </div>
                    )}
                  {(
                    <SWOT2
                      strengths={
                        props.assignment
                          ? pastAssignmentInstance?.feedback_to_candidate
                            ?.strengths
                          : pastProjectInstance?.feedback_to_candidate
                            ?.strengths
                      }
                      weakness={
                        props.assignment
                          ? pastAssignmentInstance?.feedback_to_candidate
                            ?.weaknesses
                          : pastProjectInstance?.feedback_to_candidate
                            ?.weaknesses
                      }
                      oppurtunities={
                        props.assignment
                          ? pastAssignmentInstance?.feedback_to_candidate
                            ?.opportunities
                          : pastProjectInstance?.feedback_to_candidate
                            ?.opportunities
                      }
                      threats={
                        props.assignment
                          ? pastAssignmentInstance?.feedback_to_candidate
                            ?.threats
                          : pastProjectInstance?.feedback_to_candidate
                            ?.threats
                      }
                    />
                  )}

                  {accordion?.length > 0 && <div className="my-3">
                    <Accordion defaultActiveKey="0">
                      <Accordion.Item eventKey="0">
                        <Accordion.Header>
                          <span className="text-3">
                            <span id={`Feedback Details`} className="recommended-jobs-filter-selected-entity-title">
                              Feedback Details
                            </span>

                          </span>
                        </Accordion.Header>
                        <Accordion.Body>
                          <Table
                          >
                            <thead>
                              <tr className='header'>
                                <th className="w-25">

                                </th>
                                <th id={`Remarks`} className="w-75">
                                  Remarks
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              {(accordion || [])?.map((item, index) => <>
                                <tr>
                                  <th scope="row">
                                    <div className="token-card-div">
                                      <div className="int-top-div">
                                        <h6 id={`${item?.key}_${index}`}>{item?.key || "-"}</h6>
                                      </div>
                                    </div>
                                  </th>
                                  <td className='credit h-100'>
                                    <div className='h-100'>
                                      <div id={`value_${index}`}>
                                        {item?.value ? (
                                          typeof item?.value === "string" ? item?.value : item?.value?.map((d) => <div>{d}</div>)
                                        ) : ""}
                                      </div>
                                    </div>
                                  </td>
                                </tr>
                              </>)}
                            </tbody>
                          </Table>
                        </Accordion.Body>
                      </Accordion.Item>
                    </Accordion>
                  </div>}

                  {accordion2?.length > 0 && <div className="my-3">
                    <Accordion defaultActiveKey="0">
                      <Accordion.Item eventKey="0">
                        <Accordion.Header>
                          <span className="text-3">
                            <span id={`Additional Details`} className="recommended-jobs-filter-selected-entity-title">
                              Additional Details
                            </span>
                          </span>
                        </Accordion.Header>
                        <Accordion.Body>
                          <Table
                          >
                            <thead>
                              <tr className='header'>
                                <th id={`Factors`} className="w-25">
                                  Factors
                                </th>
                                <th id={`Rating`} className="w-25">
                                  Rating
                                </th>
                                <th id={`Remarks`} className="w-75">
                                  Remarks
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              {(accordion2 || [])?.map((item, index) => <>
                                <tr>
                                  <th scope="row">
                                    <div className="token-card-div">
                                      <div className="int-top-div">
                                        <h6 id={`${item?.key}_${index}`}>{item?.key || "-"}</h6>
                                      </div>
                                    </div>
                                  </th>
                                  <td className='credit h-100'>
                                    <div className='h-100'>
                                      <div id={`${item?.rating}_${index}`}><b>{item?.rating || ""}</b></div>
                                    </div>
                                  </td>
                                  <td className='credit h-100'>
                                    <div className='h-100'>
                                      {item?.key === "Best Practices" ? <div>
                                        <div id={`Best Practices`}>{item?.value?.main || ""}</div>
                                        {item?.value?.anti_patterns?.length > 0 && <>
                                          <div id={`Anti Patterns`}><b>Anti Patterns: </b></div>
                                          <div>
                                            <ul id={`value_${index}`}>
                                              {item?.value?.anti_patterns?.map((b) => <li id={`li_value_${index}`}>{b}</li>)}
                                              {/* <li>{item?.value?.anti_patterns?.[0]}</li>
                                              <li>{item?.value?.anti_patterns?.[1]}</li> */}
                                            </ul>
                                          </div>
                                        </>}
                                        {item?.value?.deprecated_practices > 0 && <>
                                          <div><b id={`Deprecated`}>Deprecated Practices: </b></div>
                                          <div>
                                            <ul id={`Deprecated_ul`}>
                                              {item?.value?.deprecated_practices?.map((c) => <li id={`Deprecated_li`}>{c}</li>)}
                                              {/* <li>{item?.value?.deprecated_practices?.[0]}</li> */}
                                            </ul>
                                          </div>
                                        </>}
                                      </div> : <div>{item?.value ? (
                                        typeof item?.value === "string" ? item?.value : item?.value?.map((d) => <div id={`value_${index}`}>{d}</div>)
                                      ) : ""}</div>}

                                    </div>
                                  </td>
                                </tr>
                              </>)}
                            </tbody>
                          </Table>
                        </Accordion.Body>
                      </Accordion.Item>
                    </Accordion>
                  </div>}

                  {accordion3?.length > 0 && <div className="my-3">
                    <Accordion defaultActiveKey="0">
                      <Accordion.Item eventKey="0">
                        <Accordion.Header>
                          <span className="text-3">
                            <span id={`Code Detailed Feedback`} className="recommended-jobs-filter-selected-entity-title">
                              Code Detailed Feedback
                            </span>
                          </span>
                        </Accordion.Header>
                        <Accordion.Body>
                          <Table
                          >
                            <thead>
                              <tr className='header'>
                                <th id={`Code Issues`} className="w-50">
                                  Code Issues
                                </th>
                                <th id={` Code Resolution`} className="w-50">
                                  Code Resolution
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              {(accordion3?.[0]?.value || [])?.map((item, index) => <>
                                <tr>
                                  <th scope="row">
                                    <div className="token-card-div">
                                      <div className="int-top-div">
                                        <pre id={`${item}_${index}`} style={{ whiteSpace: "break-spaces", fontWeight: "100" }}>{item || ""}</pre>
                                      </div>
                                    </div>
                                  </th>
                                  <td className='credit h-100'>
                                    <div className='h-100'>
                                      <div><h6 id={`h6_${index}`}>{accordion3?.[1].value?.[index] || "-"}</h6></div>
                                    </div>
                                  </td>
                                </tr>
                              </>)}
                            </tbody>
                          </Table>
                        </Accordion.Body>
                      </Accordion.Item>
                    </Accordion>
                  </div>}

                  {accordion4?.length > 0 && <div className="my-3">
                    <Accordion defaultActiveKey="0">
                      <Accordion.Item eventKey="0">
                        <Accordion.Header>
                          <span className="text-3">
                            <span className="recommended-jobs-filter-selected-entity-title" id={`Code Optimization`}>
                              Code Optimization
                            </span>
                          </span>
                        </Accordion.Header>
                        <Accordion.Body>
                          <Table
                          >
                            <thead>
                              <tr className='header' >
                                {accordion4?.[0]?.code_snippet ? <th className="w-50" id={` Code Snippet`}>
                                  Code Snippet
                                </th> : <>
                                  <th id={`Optimized Code`} className="w-25">
                                    Original Code
                                  </th>
                                  <th id={``} className="w-25">
                                    Optimized Code
                                  </th>
                                </>}
                                <th id={`Code Explanation`} className="w-50">
                                  Code Explanation
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              {(accordion4 || [])?.map((item, index) => <>
                                <tr>
                                  {item?.code_snippet ? <th scope="row">
                                    <div className="token-card-div">
                                      <div className="int-top-div">
                                        <pre id={`code_snippet_${index}`} style={{ whiteSpace: "break-spaces", fontWeight: "100" }}>{item?.code_snippet || ""}</pre>
                                      </div>
                                    </div>
                                  </th> : <>
                                    <th scope="row">
                                      <div className="token-card-div">
                                        <div className="int-top-div">
                                          <pre id={`original_code_${index}`} style={{ whiteSpace: "break-spaces", fontWeight: "100" }}>{item?.original_code || ""}</pre>
                                        </div>
                                      </div>
                                    </th>
                                    <th scope="row">
                                      <div className="token-card-div">
                                        <div className="int-top-div">
                                          <pre id={`optimized_code_${index}`} style={{ whiteSpace: "break-spaces", fontWeight: "100" }}>{item?.optimized_code || ""}</pre>
                                        </div>
                                      </div>
                                    </th>
                                  </>}

                                  <td className='credit h-100'>
                                    <div className='h-100'>
                                      <div id={`explanation`}>{item?.explanation || ""}</div>
                                    </div>
                                  </td>
                                </tr>
                              </>)}
                            </tbody>
                          </Table>
                        </Accordion.Body>
                      </Accordion.Item>
                    </Accordion>
                  </div>}
                  {accordion5?.length > 0 && <div className="my-3">
                    <Accordion defaultActiveKey="0">
                      <Accordion.Item eventKey="0">
                        <Accordion.Header>
                          <span className="text-3">
                            <span className="recommended-jobs-filter-selected-entity-title" id={`Diagram Optimization`}>
                              Diagram Optimization
                            </span>
                          </span>
                        </Accordion.Header>
                        <Accordion.Body>
                          <Table
                          >
                            <thead>
                              <tr className='header' >

                                <th id={`original_element`} >
                                  Original Element
                                </th>
                                <th id={`optimized_element`} >
                                  Optimized Element
                                </th>
                                <th id={`Explanation`} >
                                  Explanation
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              {(accordion5 || [])?.map((item, index) => <>
                                <tr>
                                  <td className=' h-100'>
                                    <div className='h-100'>
                                      <div id={`original_element`}>{item?.original_element || ""}</div>
                                    </div>
                                  </td>
                                  <td className=' h-100'>
                                    <div className='h-100'>
                                      <div id={`optimized_element`}>{item?.optimized_element || ""}</div>
                                    </div>
                                  </td>
                                  <td className=' h-100'>
                                    <div className='h-100'>
                                      <div id={`explanation`}>{item?.explanation || ""}</div>
                                    </div>
                                  </td>
                                </tr>
                              </>)}
                            </tbody>
                          </Table>
                        </Accordion.Body>
                      </Accordion.Item>
                    </Accordion>
                  </div>}
                  {accordion6?.length > 0 && <div className="my-3">
                    <Accordion defaultActiveKey="0">
                      <Accordion.Item eventKey="0">
                        <Accordion.Header>
                          <span className="text-3">
                            <span className="recommended-jobs-filter-selected-entity-title" id={`Diagram Optimization`}>
                              PPT Optimization
                            </span>
                          </span>
                        </Accordion.Header>
                        <Accordion.Body>
                          <Table
                          >
                            <thead>
                              <tr className='header' >

                                <th id={`original_element`} >
                                  Original Slide
                                </th>
                                <th id={`optimized_element`} >
                                  Optimized Slide
                                </th>
                                <th id={`Explanation`} >
                                  Explanation
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              {(accordion6 || [])?.map((item, index) => <>
                                <tr>
                                  <td className=' h-100'>
                                    <div className='h-100'>
                                      <div id={`original_slide`}>{item?.original_slide || ""}</div>
                                    </div>
                                  </td>
                                  <td className=' h-100'>
                                    <div className='h-100'>
                                      <div id={`optimized_slide`}>{item?.optimized_slide || ""}</div>
                                    </div>
                                  </td>
                                  <td className=' h-100'>
                                    <div className='h-100'>
                                      <div id={`explanation_2`}>{item?.explanation || ""}</div>
                                    </div>
                                  </td>
                                </tr>
                              </>)}
                            </tbody>
                          </Table>
                        </Accordion.Body>
                      </Accordion.Item>
                    </Accordion>
                  </div>}
                  {/* submitted */}
                  <div className="submitted-project-uploaded-files-container">
                    <UploadedProjectFiles
                      assignment={props.assignment}
                      pastSubmitted
                      header={`Submitted ${props.assignment ? "Assignment" : "Project"
                        }`}
                      images={
                        props.assignment
                          ? pastAssignmentInstance?.images_list
                          : pastProjectInstance?.images_list
                      }
                      videos={
                        props.assignment
                          ? pastAssignmentInstance?.videos_list
                          : pastProjectInstance?.videos_list
                      }
                      links={
                        props.assignment
                          ? pastAssignmentInstance?.links_list
                          : pastProjectInstance?.links_list
                      }
                      zip={zip}
                      code_online={codeServerData}
                      diagram={diagram}
                      ppt={ppt}
                      quill_document={quillDocument}
                      code_zip={pastProjectInstance?.code_zip}
                      removeItem={() => { }}
                      downLoad={true}
                    />
                  </div>
                  <div className="view-project-lower-first-wrapper">
                    <div className="view-project-attribute-container">
                      {/* att */}
                      {!props.assignment && (
                        <div className="view-project-single-attribute-container">
                          <h1 id={`typw`} className="text-tiny-normal view-project-color-brown">
                            Type
                          </h1>
                          <h1 className="text-2b" id={`type_value`}>
                            {pastProjectInstance?.type} Project
                          </h1>
                        </div>
                      )}
                      <div className="view-project-single-attribute-container">
                        <h1 className="text-tiny-normal view-project-color-brown" id={`level`}>
                          Difficulty level
                        </h1>
                        <h1 className="text-2b" id={`level_Value`}>
                          {props.assignment
                            ? pastAssignmentInstance?.difficulty
                            : pastProjectInstance?.difficulty}
                        </h1>
                      </div>
                      <div className="view-project-single-attribute-container">
                        <h1 className="text-tiny-normal view-project-color-brown" id={`date`}>
                          {props.assignment ? "Assignment" : "Project"} Assign
                          Date
                        </h1>
                        <h1 className="text-2b" id={`date_value`}>
                          {props.assignment
                            ? pastAssignmentInstance?.date
                              ? getDate(pastAssignmentInstance?.date)
                              : "-"
                            : pastProjectInstance?.date
                              ? getDate(pastProjectInstance?.date)
                              : "-"}
                        </h1>
                      </div>
                      <div className="view-project-single-attribute-container">
                        <h1 className="text-tiny-normal view-project-color-brown" id={`due_date`}>
                          {props.assignment ? "Assignment" : "Project"} Due Date
                        </h1>
                        <h1 className="text-2b" id={`due_Date_Value`}>
                          {props.assignment
                            ? pastAssignmentInstance?.due_date ? getDate(pastAssignmentInstance?.due_date) : '-'
                            : pastProjectInstance?.due_date ? getDate(pastProjectInstance?.due_date) : '-'}
                        </h1>
                      </div>
                    </div>
                    {/* skill */}
                    <div className="view-project-skills-container">
                      <h1 id={`skill`} className="text-tiny-normal view-project-color-brown">
                        Skills
                      </h1>
                      <div className="view-project-skills-list-wrapper">
                        {(props?.assignment
                          ? pastAssignmentInstance
                          : pastProjectInstance
                        )?.skills_list?.map((skill, index) => {
                          return (
                            <div
                              id={`skill_${index}`}
                              className="view-project-skill-item"
                              key={index}
                            >
                              {skill}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                  {/* description */}
                  <div className="view-project-description-wrapper">
                    <h1 className="header-4" id={`des`}>
                      {props.assignment ? "Assignment" : "Project"} Description
                    </h1>
                    <h1 id={`des_value`} className="text-1a view-project-color-brown">
                      {props.assignment
                        ? pastAssignmentInstance?.description
                        : pastProjectInstance?.description}
                    </h1>
                  </div>
                  {/* materials */}
                  <div className="view-project-materials-wrapper past-submitted-project-materials-wrapper">
                    <h1 id={`instructions`} className="header-4 view-project-header-margin">
                      Instructions
                    </h1>
                    <div id={`instructions_value`} className="view-project-materails-list-container">
                      {parse(
                        (props.assignment
                          ? pastAssignmentInstance
                          : pastProjectInstance
                        )?.instructions || ""
                      )}
                    </div>
                  </div>
                  {/* objectives */}
                  {(props.assignment
                    ? pastAssignmentInstance
                    : pastProjectInstance
                  )?.objectives?.[0] && (
                      <div className="view-project-materials-wrapper">
                        <h1 id='objectives' className="header-4 view-project-header-margin">
                          {props.assignment ? "Assignment" : "Project"} Objectives
                        </h1>
                        <div id='objectives_value' className="view-project-materails-list-container">
                          {parse(
                            (props.assignment
                              ? pastAssignmentInstance
                              : pastProjectInstance
                            )?.objectives || ""
                          )}
                        </div>
                      </div>
                    )}
                  {/* instructions */}
                  {/* <div className="view-project-materials-wrapper">
                <h1 className="header-4 view-project-header-margin">
                  Instructions
                </h1>
                <div className="view-project-materails-list-container">
                  {parse(
                    (props.assignment
                      ? pastAssignmentInstance
                      : pastProjectInstance
                    )?.instructions
                  )}
                </div>
              </div> */}
                  {/* benefits */}
                  <div className="view-project-materials-wrapper">
                    <h1 id='benefits' className="header-4 view-project-header-margin">
                      {props.assignment ? "Assignment" : "Project"} Benefits
                    </h1>
                    <div id='benefits_value' className="view-project-materails-list-container">
                      {parse(
                        (props.assignment
                          ? pastAssignmentInstance
                          : pastProjectInstance
                        )?.benefits || ""
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="d-flex justify-content-between mt-5">
              <h4 className="section-heading mb-3">Recommended Courses</h4>
              <div className="dashboard-test-slider-images-container">
                <div className="dashboard-test-slider-image-container">
                  <img
                    src={prevArrow}
                    alt=""
                    className="dashboard-test-slider-nav-image"
                    onClick={() => (trainingRef.current.scrollLeft += -200)}
                  />
                </div>
                <div className="dashboard-test-slider-image-container">
                  <img
                    src={nextArrow}
                    alt=""
                    className="dashboard-test-slider-nav-image"
                    onClick={() => (trainingRef.current.scrollLeft += 200)}
                  />
                </div>
              </div>
            </div>
            <div
              className="attempted-test-cards-main-container attempted-test-dashboard-test-slider-container"
              ref={trainingRef}
            >
              <div className="recommended-trainings-trainings-card-container dashboard-recommended-trainings-trainings-card-container">
                {(trainingData || [])?.map((data, index) => {
                  return (
                    <TrainingsCard
                      key={index}
                      title={data?.name || ''}
                      image={data?.thumbnail || training1}
                      level={data?.level}
                      buttonText="View Training"
                      duration={`${duration(data?.training_duration || 0)}`}
                      onClick={() => navigate(`/training_overview/training?id=${data?.id}`)}
                    />
                  );
                })}
              </div>
            </div>
            {/* <h1 id='recommended-test' className="header-1 results-sub-header">Recommended Tests</h1>
            <div className="recommended-test-container">
              {trainingData2.map((data, index) => {
                return (
                  <TrainingsCard
                    key={index}
                    title={data.title}
                    image={data.image}
                    buttonText="Start Test"
                    coin
                    duration
                  />
                );
              })}
            </div> */}
          </div>
        </>
      ) : (
        <Loader />
      )}
    </div>
  );
}
