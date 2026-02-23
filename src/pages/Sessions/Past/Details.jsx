import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import moment from "moment";
import { useEffect, useRef, useState } from "react";
import { Col, Row } from "react-bootstrap";
import Accordion from "react-bootstrap/Accordion";
import { AiFillDollarCircle, AiOutlineDollar } from "react-icons/ai";
import { FaQuoteLeft } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { Table } from "reactstrap";
import quality from "../../../assets/images/icons/combined-shape@2x.png";
import group from "../../../assets/images/icons/group-7@2x.png";
import skill from "../../../assets/images/icons/manual@2x.png";
import percent from "../../../assets/images/icons/percentage.png";
import question from "../../../assets/images/icons/report@2x.png";
import trophy from "../../../assets/images/icons/trophy-cup-silhouette@2x.png";
import video from "../../../assets/images/icons/video.png";
import training1 from "../../../assets/images/photoshop.jpg";
import nextArrow from "../../../assets/images/survey/next-arrow.png";
import prevArrow from "../../../assets/images/survey/previous-arrow.png";
import passingScore from "../../../assets/images/survey/report@3x.png";
import {
  ButtonComponent,
  CardContent,
  IconContent,
  Loader,
  PageHeader,
} from "../../../components";
import Breadcrumbs from "../../../components/Breadcrumbs";
import FeedbackCircleProgress from "../../../components/FeedbackCircleProgress";
import LineProgress from "../../../components/LineProgress";
import SWOT2 from "../../../components/SWOT/SWOT2";
import TrainingsCard from "../../../components/TrainingsCard/TrainingsCard";
import { getProctoringAPI } from "../../../services/slices/proctoringSlice";
import {
  getInterviewByIDAPI,
  getSessionNotesAPI,
  pastSessionFeedbackDetailsAPI,
} from "../../../services/slices/sessionSlice";
import { getRecommendationTrainingApi } from "../../../services/slices/trainingSlice";
import MockVideoPlayer from "./MockVideoPlayer";
import Notes from "./Notes";
import "./Past.styles.scss";
import ResumeVideoPlayer from "./ResumeVideoPlayer";
import VideoPlayer from "./VideoPlayer";

const Details = ({ job, data }) => {
  const [modalShow, setModalShow] = useState(false);
  const [dataContent, setData] = useState("");
  const [videoModalShow, setVideoModalShow] = useState(false);
  const [aiVideoModalShow, setAIVideoModalShow] = useState(false);
  const [resumeVideoModalShow, setResumeVideoModalShow] = useState(false);
  const [mockVideoModalShow, setMockVideoModalShow] = useState(false);
  const [url, setURL] = useState([]);
  const [videoData, setVideoData] = useState("");
  const type = localStorage.getItem("user_type");
  const [evidenceData, setEvidenceData] = useState(null);
  const [candidateLoader, setCandidateLoader] = useState(true);
  const labelMapping = {
    "tab_focus_lost": "Tab Switched",
    "no_face_detected": "No Face Detected",
    "multiple_faces_detected": "Multiple Faces",
  };
  const { id } = useParams();
  const dispatch = useDispatch();

  console.log("---------evidenceData-----------", evidenceData);

  useEffect(() => {
    if (id && data?.api_main_route) {
      if (data?.type === "interview") {
        dispatch(
          pastSessionFeedbackDetailsAPI({
            path: `/get_interview_feedback?id=${id}`,
          })
        );
      } else if (data?.type === "mentor") {
        dispatch(
          pastSessionFeedbackDetailsAPI({
            path: `/get_mentor_feedback?id=${id}`,
          })
        );
      } else if (data?.type === "coach") {
        dispatch(
          pastSessionFeedbackDetailsAPI({
            path: `/get_coach_feedback?id=${id}`,
          })
        );
      }
      dispatch(
        getSessionNotesAPI({
          path: `/interview-note-operation?interview_instance_id=${id}`,
        })
      );
      dispatch(
        getInterviewByIDAPI({
          path: `${data?.api_main_route}?id=${id}&count=1&page=1`,
        })
      );
    }
  }, [id, data?.api_main_route]);

  useEffect(() => {
    dispatch(getProctoringAPI({ test_session_id: id })).then((res) => {
      if (res?.status === 200) {
        const resultArray = Object.keys(res?.data?.violation_counts).map((key) => ({
          key,
          value: res?.data?.violation_counts[key],
          display: labelMapping[key] || key,
        }));
        setEvidenceData(resultArray);
      }
    })
  }, [id])

  const {
    pastSessionFeedbackDetailsData,
    getSessionNotesData,
    getInterviewByIDData,
    pastSessionData,
    feedbackIndex,
    loading,
    loadingPastSession,
  } = useSelector((state) => state.session);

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
    type === 'candidate' && dispatch(getRecommendationTrainingApi({ activity: 'trainings' }));
  }, [])
  const [accordion, setAccordion] = useState([]);
  const [accordion2, setAccordion2] = useState([]);

  useEffect(() => {
    if (pastSessionFeedbackDetailsData) {
      const feedbackArray = pastSessionFeedbackDetailsData?.feedback_to_candidate?.improvements ? pastSessionFeedbackDetailsData?.feedback_to_candidate?.improvements : [];
      setAccordion(feedbackArray);
      let a = [];
      if (pastSessionFeedbackDetailsData?.feedback_to_candidate?.explanations) {

        pastSessionFeedbackDetailsData?.feedback_to_candidate?.explanations?.ra_explanation && a.push({ key: "Rating Evaluation", rating: pastSessionFeedbackDetailsData?.feedback_to_candidate?.average_rating || 0, value: pastSessionFeedbackDetailsData?.feedback_to_candidate?.explanations?.ra_explanation || "-" })

        pastSessionFeedbackDetailsData?.feedback_to_candidate?.explanations?.score_explaination && a.push({ key: "Score Evaluation", rating: pastSessionFeedbackDetailsData?.feedback_to_candidate?.average_rating || 0, value: pastSessionFeedbackDetailsData?.feedback_to_candidate?.explanations?.score_explaination || "-" })

        pastSessionFeedbackDetailsData?.feedback_to_candidate?.explanations?.ts_explanation && a.push({ key: "Technical Skills", rating: pastSessionFeedbackDetailsData?.feedback_to_candidate?.ratings?.technical_skills || 0, value: pastSessionFeedbackDetailsData?.feedback_to_candidate?.explanations?.ts_explanation || "-" })

        pastSessionFeedbackDetailsData?.feedback_to_candidate?.explanations?.cs_explaination && a.push({ key: "Communication Skills", rating: pastSessionFeedbackDetailsData?.feedback_to_candidate?.ratings?.communication_skills || 0, value: pastSessionFeedbackDetailsData?.feedback_to_candidate?.explanations?.cs_explaination || "-" })

        pastSessionFeedbackDetailsData?.feedback_to_candidate?.explanations?.ps_explaination && a.push({ key: "Problem Solving", rating: pastSessionFeedbackDetailsData?.feedback_to_candidate?.problem_solving || 0, value: pastSessionFeedbackDetailsData?.feedback_to_candidate?.explanations?.ps_explaination || "-" })

        pastSessionFeedbackDetailsData?.feedback_to_candidate?.explanations?.confidence_explaination && a.push({ key: "Confidence", rating: pastSessionFeedbackDetailsData?.feedback_to_candidate?.ratings?.confidence || 0, value: pastSessionFeedbackDetailsData?.feedback_to_candidate?.explanations?.confidence_explaination || "-" })

        pastSessionFeedbackDetailsData?.feedback_to_candidate?.explanations?.tf_explaination && a.push({ key: "Technical Proficiency", rating: pastSessionFeedbackDetailsData?.feedback_to_candidate?.technical_proficiency || 0, value: pastSessionFeedbackDetailsData?.feedback_to_candidate?.explanations?.tf_explaination || "-" })
      }
      setAccordion2(a);
    }
  }, [pastSessionFeedbackDetailsData]);

  function getAnsweredQuestion() {
    let length = pastSessionData?.[feedbackIndex]?.question_answers?.length;
    let counter = 0;
    pastSessionData?.[feedbackIndex]?.question_answers?.forEach((question) => {
      if (question.answer) {
        counter++;
      }
    });
    return `${counter} / ${length}`;
  }

  const changeVideoData = () => {
    let a = [];
    getInterviewByIDData?.question_answers?.map((item) => {
      a.push({
        answer: item?.answer_text,
        question: item?.question_text
      })
    })
    setVideoData(a);
    setAIVideoModalShow(true);
  }

  const canvasRef = useRef(null);


  const handleDownload = async () => {
    const element = canvasRef.current;
    if (!element) return;

    // Capture as high-res canvas
    const canvas = await html2canvas(element, { scale: 2, useCORS: true });
    const pdf = new jsPDF("p", "mm", "a4");
    const imgPadding = 2;
    const margin = 10;
    const pdfWidth = 210 - 2 * margin; // usable width
    const pdfHeight = 297 - 2 * margin; // usable height

    const imgWidth = pdfWidth;

    // Scale image height for given width
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    // Subject heading
    const subject = getInterviewByIDData?.subject || "Interview";
    pdf.setFontSize(12);
    pdf.setFont("helvetica", "bold");
    const textWidth = pdf.getTextWidth(subject);
    const xPosition = margin + (pdfWidth - textWidth) / 2;
    pdf.text(subject, xPosition, margin + 7);

    // First page leaves space for heading
    let yOffset = margin + 15;
    let pageCanvasHeight =
      (pdfHeight - (yOffset - margin)) * canvas.width / pdfWidth;
    let remainingHeight = canvas.height;
    let pageIndex = 0;

    const overlap = 190; // pixels repeated between pages

    while (remainingHeight > 0) {
      // Create temp canvas for current page slice
      const pageCanvas = document.createElement("canvas");
      const pageCtx = pageCanvas.getContext("2d");
      const sliceHeight = Math.min(pageCanvasHeight, remainingHeight);

      pageCanvas.width = canvas.width;
      pageCanvas.height = sliceHeight + (pageIndex > 0 ? overlap : 0);

      // Copy part of the original canvas into temp canvas
      pageCtx.drawImage(
        canvas,
        0,
        pageIndex * pageCanvasHeight - (pageIndex > 0 ? overlap : 0),
        canvas.width,
        sliceHeight + (pageIndex > 0 ? overlap : 0),
        0,
        0,
        canvas.width,
        sliceHeight + (pageIndex > 0 ? overlap : 0)
      );

      const pageData = pageCanvas.toDataURL("image/png");
      const sliceHeightMM =
        ((sliceHeight + (pageIndex > 0 ? overlap : 0)) * pdfWidth) / canvas.width;

      // Draw border
      pdf.setLineWidth(0.3);
      pdf.rect(margin, margin, pdfWidth, 297 - 2 * margin, "S");

      // Add slice image
      pdf.addImage(pageData, "PNG", margin + imgPadding, yOffset + imgPadding, imgWidth - imgPadding * 2, sliceHeightMM - imgPadding * 2);

      remainingHeight -= sliceHeight;
      pageIndex++;

      if (remainingHeight > 0) {
        pdf.addPage();
        yOffset = margin; // reset top margin for next pages
        pageCanvasHeight = (pdfHeight * canvas.width) / pdfWidth;
      }
    }

    pdf.save(`${getInterviewByIDData?.subject}.pdf`);
  };

  return (
    <>
      <>
        {(loading || loadingPastSession) && <Loader />}
        {!job && <div className="schedule-topbar">
          <Breadcrumbs
            breadCrumbTitle={data?.breadcrumbs?.[2]}
            breadCrumbParent={{ name: "Home", route: "/survey" }}
            breadCrumbParent2={{
              name: `${data?.breadcrumbs?.[0]}`,
              route: "/survey",
            }}
            breadCrumbParent3={{
              name: `${data?.breadcrumbs?.[1]}`,
              route: "/survey",
            }}
            breadCrumbActive={data?.breadcrumbs?.[2]}
          />
        </div>}


        <div className={`mt-5 interview-details-main ${job ? 'px-3' : ''}`}>
          <div className="d-flex justify-content-between">
            <PageHeader title={`${getInterviewByIDData?.subject} - Detail`} />
            {pastSessionFeedbackDetailsData?.feedback_to_candidate && <ButtonComponent type="button"
              name="Download Feedback"
              size="sm"
              variant="outline-primary"
              onClick={handleDownload} />}
          </div>
          {!loadingPastSession && (pastSessionFeedbackDetailsData?.feedback_to_candidate ? <></> : <span className="mt-1 header-5 submitted-project-wrapper-results-status">Your interview is being evaluated. Please check after some time.</span>)}

          <div className="p-2" ref={canvasRef}>
            {/* <link
              disabled
              rel="stylesheet"
              href="../Past.styles.scss"
            />
            <style type="text/css" media="print">
              {`@page {
                                size: A4 portrait;
                                margin: 2rem 0rem 2rem 0rem !important;
                            }
                            ::-webkit-scrollbar {
                                height: 0px;
                                width: 0px;
                            }`}
            </style>
            <link href="./Past.styles.scss" rel="stylesheet" /> */}
            {evidenceData?.length > 0 && <>
              <span className="mt-2 header-5 text-danger submitted-project-wrapper-results-status">We noticed a few unexpected activities during your proctored session.</span>
              <CardContent>
                <Row>
                  {evidenceData?.map((item) => <Col md="3" className="mt-2">
                    <div className="results-candidate-details-item">
                      <div className="results-candidate-details-image-wrapper">
                        <div className="results-candidate-details-image-container4 results-candidate-details-image-container">
                          <img
                            className="results-candidate-details-image"
                            src={passingScore}
                            alt="star"
                          />
                        </div>
                        <div className="d-flex flex-column">
                          <h1 className="text-1a results-candidate-text" id='rank'>{item?.display}</h1>
                          <h1 className="text-bold results-candidate-text" id='rank_value'>
                            {item?.value}
                          </h1>
                        </div>
                      </div>
                    </div>
                  </Col>)}

                </Row>
              </CardContent>
            </>}

            {pastSessionFeedbackDetailsData?.feedback_to_candidate && <CardContent
              title="Feedback for you"
              subtitle={`${moment(getInterviewByIDData?.interview_date).format(
                "DD MMM YYYY"
              )} ${getInterviewByIDData?.interview_time || "-"}`}
              className="clearfix"
            >
              <div className="d-flex justify-content-between flex-wrap gap-2">
                <Col md="12" sm="12">
                  <div className="mb-5 d-flex gap-3 flex-wrap">
                    <IconContent
                      title="Score"
                      name={`${Number(pastSessionFeedbackDetailsData?.feedback_to_candidate
                        ?.scores_data?.[0]?.total_score).toFixed(2) || 0
                        } %`}
                      imgUrl={trophy}
                      bgColor="#8a47e5"
                    />

                    <IconContent
                      title="Answered Questions"
                      // name={getAnsweredQuestion()}
                      name={`${(pastSessionFeedbackDetailsData?.feedback_to_candidate
                        ?.ratings?.answered_question || pastSessionFeedbackDetailsData?.feedback_to_candidate
                          ?.scores_data?.[0]?.answered_questions) || 0
                        } / ${pastSessionFeedbackDetailsData?.feedback_to_candidate
                          ?.ratings?.total_question_asked || pastSessionFeedbackDetailsData?.feedback_to_candidate
                            ?.scores_data?.[0]?.total_question_asked || 0
                        }`}
                      imgUrl={question}
                      bgColor="
                  #56d1f4"
                    />

                    <IconContent
                      title="Soft Skills"
                      name={`${Number(pastSessionFeedbackDetailsData?.feedback_to_candidate
                        ?.scores_data?.[0]?.soft_skills_score).toFixed(2) || 0
                        } %`}
                      imgUrl={skill}
                      bgColor="
                  #7ed321"
                    />

                    <IconContent
                      title="Technical Skills"
                      name={`${Number(pastSessionFeedbackDetailsData?.feedback_to_candidate
                        ?.scores_data?.[0]?.tech_skills_score || pastSessionFeedbackDetailsData?.feedback_to_candidate
                          ?.ratings?.technical_skills).toFixed(2) || 0
                        } %`}
                      imgUrl={percent}
                      bgColor="
                  #d662f6"
                    />
                  </div>
                  <Row >
                    <Col className="mt-4" md="1">
                      <FeedbackCircleProgress
                        rating={
                          Number(
                            pastSessionFeedbackDetailsData?.feedback_to_candidate
                              ?.average_rating
                          ).toFixed(1) || 0
                        }
                      />
                    </Col>
                    <Col className="mt-4" md="4">
                      <LineProgress
                        icon={<AiOutlineDollar />}
                        name="Communication Skills"
                        rating={
                          pastSessionFeedbackDetailsData?.feedback_to_candidate
                            ?.ratings?.communication_skills || 0
                        }
                        displayType="horizontal"
                      />
                      <LineProgress
                        name="Technical Skills"
                        rating={
                          pastSessionFeedbackDetailsData?.feedback_to_candidate
                            ?.technical_proficiency || 0
                        }
                        displayType="horizontal"
                      />
                      <LineProgress
                        name={pastSessionFeedbackDetailsData?.feedback_to_candidate
                          ?.ratings?.confidence ? 'Confidence' : 'Soft Skills'}
                        rating={
                          pastSessionFeedbackDetailsData?.feedback_to_candidate
                            ?.ratings?.softskills || pastSessionFeedbackDetailsData?.feedback_to_candidate
                              ?.ratings?.confidence || 0
                        }
                        displayType="horizontal"
                      />
                      <LineProgress
                        name="Problem Solving Skills"
                        rating={
                          pastSessionFeedbackDetailsData?.feedback_to_candidate
                            ?.problem_solving || 0
                        }
                        displayType="horizontal"
                      />
                    </Col>
                    <Col className="mt-4" md='7'>
                      <div className="quto mt-0">
                        <FaQuoteLeft />{" "}
                        <p>
                          {pastSessionFeedbackDetailsData?.feedback_to_candidate
                            ?.text || "No Comments"}
                        </p>
                      </div>
                    </Col>
                  </Row>
                </Col>
                <Col className="mt-2" md="12" sm="12">
                  {pastSessionFeedbackDetailsData?.feedback_to_candidate?.swot && (
                    <SWOT2
                      strengths={pastSessionFeedbackDetailsData?.feedback_to_candidate?.swot?.strength}
                      weakness={
                        pastSessionFeedbackDetailsData?.feedback_to_candidate?.swot
                          ?.weakness
                      }
                      oppurtunities={
                        pastSessionFeedbackDetailsData?.feedback_to_candidate?.swot?.opportunity
                      }
                      threats={pastSessionFeedbackDetailsData?.feedback_to_candidate?.swot?.threats}
                    />
                  )}

                </Col>


              </div>
            </CardContent>}

            {<Row className="match-height">
              {getInterviewByIDData?.interview_type === "agent_resume_interview" ? <>
                <Col md="12">
                  <CardContent title="Recording for you" className="clearfix">
                    <div className="files-div">
                      <div>
                        <img src={video} /> <span>Mock Interview Recording</span>
                      </div>
                      <div>
                        <ButtonComponent
                          type="button"
                          name="VIEW"
                          size="sm"
                          variant="outline-primary"
                          onClick={() => {
                            setVideoData(
                              getInterviewByIDData?.question_answers
                            );
                            setMockVideoModalShow(true);
                          }}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Col>
              </> : getInterviewByIDData?.interview_type === "resume_evaluation" ? <>
                <Col md="12">
                  <CardContent title="Recording for you" className="clearfix">
                    <div className="files-div">
                      <div>
                        <img src={video} /> <span>Resume Interview Recording</span>
                      </div>
                      <div>
                        <ButtonComponent
                          type="button"
                          name="VIEW"
                          size="sm"
                          variant="outline-primary"
                          onClick={() => {
                            setVideoData(
                              getInterviewByIDData?.question_answers
                            );
                            setResumeVideoModalShow(true);
                          }}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Col>
              </> : <>
                <Col md="7">
                  <CardContent title="Notes" className="clearfix">
                    {typeof getSessionNotesData !== "string" ? (
                      (getSessionNotesData || [])?.map((item) => (
                        <div key={item?.note_id} className="notes-div">
                          <p>{item?.content}</p>
                          <div className="d-flex justify-content-between">
                            <span>
                              {moment
                                .utc(item?.timestamp)
                                .local()
                                .format("DD MMM YYYY hh:mm a")}
                            </span>
                            <ButtonComponent
                              type="button"
                              name="VIEW"
                              size="sm"
                              variant="outline-primary"
                              onClick={() => {
                                setData(item?.content);
                                setModalShow(true);
                              }}
                            />
                          </div>
                        </div>
                      ))
                    ) : (
                      <p>No Notes Found!</p>
                    )}
                    {typeof getSessionNotesData !== "string" && getSessionNotesData?.length === 0 && <p>No Notes Found!</p>}
                  </CardContent>
                </Col>
                <Col md="5">
                  <CardContent title="Files for you" className="clearfix">
                    {getInterviewByIDData?.interview_type === "ai_interview" ? (
                      <>
                        <div className="files-div">
                          <div>
                            <img src={video} /> <span>AI Interview Recording</span>
                          </div>
                          <div>
                            <ButtonComponent
                              type="button"
                              name="VIEW"
                              size="sm"
                              variant="outline-primary"
                              onClick={() => {
                                changeVideoData();
                              }}
                            />
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="files-div">
                        <div>
                          <img src={video} /> <span>Interview Recording</span>
                        </div>
                        <div>
                          <ButtonComponent
                            type="button"
                            name="VIEW"
                            size="sm"
                            variant="outline-primary"
                            onClick={() => {
                              setURL(
                                JSON.parse(getInterviewByIDData?.meeting_url) || ""
                              );
                              setVideoModalShow(true);
                            }}
                          />
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Col>
              </>}

            </Row>}

            {accordion?.length > 0 && <>
              <div className="my-3">
                <Accordion defaultActiveKey="0">
                  <Accordion.Item eventKey="0">
                    <Accordion.Header>
                      <span className="text-3">
                        <span className="recommended-jobs-filter-selected-entity-title">
                          Improvement Details
                        </span>
                      </span>
                    </Accordion.Header>
                    <Accordion.Body>
                      <Table
                      >
                        <thead>
                          <tr className='header'>
                            <th className="w-50">
                              Questions
                            </th>
                            <th className="w-50">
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
                                    <h6>{item?.question || "-"}</h6>
                                  </div>
                                </div>
                              </th>
                              <td className='credit h-100'>
                                <div className='h-100'>
                                  <div>{item?.improvement || ""}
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
              </div>
            </>}

            {accordion2?.length > 0 && <div className="my-3">
              <Accordion defaultActiveKey="0">
                <Accordion.Item eventKey="0">
                  <Accordion.Header>
                    <span className="text-3">
                      <span className="recommended-jobs-filter-selected-entity-title">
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
                            Factors
                          </th>
                          <th className="w-25">
                            Rating
                          </th>
                          <th className="w-75">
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
                                  <h6>{item?.key || "-"}</h6>
                                </div>
                              </div>
                            </th>
                            <td className='credit h-100'>
                              <div className='h-100'>
                                <div><b>{item?.rating || ""}</b></div>
                              </div>
                            </td>
                            <td className='credit h-100'>
                              <div className='h-100'>
                                {item?.key === "Best Practices" ? <div>
                                  <div>{item?.value?.main || ""}</div>
                                  {item?.value?.anti_patterns?.length > 0 && <>
                                    <div><b>Anti Patterns: </b></div>
                                    <div>
                                      <ul>
                                        {item?.value?.anti_patterns?.map((b) => <li>{b}</li>)}
                                        {/* <li>{item?.value?.anti_patterns?.[0]}</li>
                                              <li>{item?.value?.anti_patterns?.[1]}</li> */}
                                      </ul>
                                    </div>
                                  </>}
                                  {item?.value?.deprecated_practices > 0 && <>
                                    <div><b>Deprecated Practices: </b></div>
                                    <div>
                                      <ul>
                                        {item?.value?.deprecated_practices?.map((c) => <li>{c}</li>)}
                                        {/* <li>{item?.value?.deprecated_practices?.[0]}</li> */}
                                      </ul>
                                    </div>
                                  </>}
                                </div> : <div>{item?.value ? (
                                  typeof item?.value === "string" ? item?.value : item?.value?.map((d) => <div>{d}</div>)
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

            <div className="position-relative">
              <CardContent
                title={
                  type === "candidate" ? data?.summary_head : "Candidate Summary"
                }
                className="clearfix"
              >
                <div>
                  {getInterviewByIDData?.interviewer_id === 411 ? (
                    <div className="d-flex py-3 justify-content-between flex-wrap">
                      {<IconContent title="Designation" name="AI Interviewer" />}
                      <IconContent title="Company" name="MyCareerNext" />
                      <IconContent
                        title={data?.date}
                        name={moment(getInterviewByIDData?.interview_date).format(
                          "DD MMM YYYY"
                        )}
                      />
                    </div>
                  ) : (
                    <div className="d-flex py-3  flex-wrap gap-3">
                      {data?.type === "interview" && (
                        <IconContent
                          title="Designation"
                          name={
                            getInterviewByIDData?.interviewer_info?.designation ||
                            getInterviewByIDData?.current_designation ||
                            ""
                          }
                        />
                      )}
                      {data?.type === "mentor" && (
                        <IconContent
                          title="Designation"
                          name={
                            getInterviewByIDData?.mentor_info?.designation ||
                            getInterviewByIDData?.current_designation ||
                            ""
                          }
                        />
                      )}
                      {data?.type === "coach" && (
                        <IconContent
                          title="Designation"
                          name={
                            getInterviewByIDData?.coach_info?.designation ||
                            getInterviewByIDData?.current_designation ||
                            ""
                          }
                        />
                      )}
                      {type === "candidate" && (
                        <>
                          {data?.type === "interview" && (
                            <>
                              <IconContent
                                title="Company"
                                name={
                                  getInterviewByIDData?.interviewer_info
                                    ?.current_company || ""
                                }
                              />
                              <IconContent
                                title="Experience"
                                name={`${getInterviewByIDData?.interviewer_info
                                  ?.relevant_experience || "0"
                                  } years`}
                              />
                            </>
                          )}
                          {data?.type === "mentor" && (
                            <>
                              <IconContent
                                title="Company"
                                name={
                                  getInterviewByIDData?.mentor_info
                                    ?.current_company || ""
                                }
                              />
                              <IconContent
                                title="Experience"
                                name={`${getInterviewByIDData?.mentor_info
                                  ?.relevant_experience || "0"
                                  } years`}
                              />
                            </>
                          )}
                          {data?.type === "coach" && (
                            <>
                              <IconContent
                                title="Company"
                                name={
                                  getInterviewByIDData?.coach_info
                                    ?.current_company || ""
                                }
                              />
                              <IconContent
                                title="Experience"
                                name={`${getInterviewByIDData?.coach_info
                                  ?.relevant_experience || "0"
                                  } years`}
                              />
                            </>
                          )}
                        </>
                      )}

                      {data?.type === "interview" && (
                        <>
                          <IconContent
                            title={data?.date}
                            name={moment(
                              getInterviewByIDData?.interview_date
                            ).format("DD MMM YYYY")}
                          />
                          <IconContent
                            title={data?.time}
                            name={getInterviewByIDData?.interview_time}
                          />
                        </>
                      )}
                      {data?.type === "mentor" && (
                        <>
                          <IconContent
                            title={data?.date}
                            name={moment(
                              getInterviewByIDData?.mentoring_date
                            ).format("DD MMM YYYY")}
                          />
                          <IconContent
                            title={data?.time}
                            name={getInterviewByIDData?.mentoring_time}
                          />
                        </>
                      )}
                      {data?.type === "coach" && (
                        <>
                          <IconContent
                            title={data?.date}
                            name={moment(
                              getInterviewByIDData?.coaching_date
                            ).format("DD MMM YYYY")}
                          />
                          <IconContent
                            title={data?.time}
                            name={getInterviewByIDData?.coaching_time}
                          />
                        </>
                      )}
                    </div>
                  )}
                </div>
              </CardContent>
              <div
                className="position-absolute"
                style={{ top: "0", right: "0", margin: "15px" }}
              >
                <div className="coins-btns">
                  <div className="coins">
                    <AiFillDollarCircle /> {200}
                  </div>
                </div>
              </div>
            </div>

          </div>


          {type === "candidate" && <div className="mt-5">
            <div className="d-flex justify-content-between">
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
          </div>}

          {/* <div className="mt-5">
            <h4 className="section-heading mb-3">Recommended Test</h4>
            <Row>
              <Col md="3">
                <div className="recommend-div">
                  <img src={photoshop1} />

                  <h5>Ultimate Photoshop Training: From Beginner to Pro</h5>
                  <div className="d-flex justify-content-between mb-3 mt-3">
                    <div className="coins">
                      <AiFillDollarCircle /> 200
                    </div>
                    <div className="duration">
                      <span className="dur">Duration</span>
                      <span className="hrs">2 hrs.</span>
                    </div>
                  </div>
                  <ButtonComponent
                    type="button"
                    name="START COURSE"
                    size="md"
                    btnWidth="100%"
                  />
                </div>
              </Col>

              <Col md="3">
                <div className="recommend-div">
                  <img src={photoshop} />

                  <h5>Photoshop CC 2020 MasterClass</h5>
                  <div className="d-flex justify-content-between mb-3 mt-3">
                    <div className="coins">
                      <AiFillDollarCircle /> 200
                    </div>
                    <div className="duration">
                      <span className="dur">Duration</span>
                      <span className="hrs">2 hrs.</span>
                    </div>
                  </div>
                  <ButtonComponent
                    type="button"
                    name="START COURSE"
                    size="md"
                    btnWidth="100%"
                  />
                </div>
              </Col>

              <Col md="3">
                <div className="recommend-div">
                  <img src={photoshop3} />

                  <h5>Ultimate Photoshop Training: From Beginner to Pro</h5>
                  <div className="d-flex justify-content-between mb-3 mt-3">
                    <div className="coins">
                      <AiFillDollarCircle /> 200
                    </div>
                    <div className="duration">
                      <span className="dur">Duration</span>
                      <span className="hrs">2 hrs.</span>
                    </div>
                  </div>
                  <ButtonComponent
                    type="button"
                    name="START COURSE"
                    size="md"
                    btnWidth="100%"
                  />
                </div>
              </Col>

              <Col md="3">
                <div className="recommend-div">
                  <img src={photoshop4} />
                  <h5>Ultimate Photoshop Training: From Beginner to Pro</h5>
                  <div className="d-flex justify-content-between mb-3 mt-3">
                    <div className="coins">
                      <AiFillDollarCircle /> 200
                    </div>
                    <div className="duration">
                      <span className="dur">Duration</span>
                      <span className="hrs">2 hrs.</span>
                    </div>
                  </div>
                  <ButtonComponent
                    type="button"
                    name="START COURSE"
                    size="md"
                    btnWidth="100%"
                  />
                </div>
              </Col>
            </Row>
          </div>

          <div className="recomm-book mt-5">
            <h4 className="section-heading mb-3">Recommended Books</h4>
            <Row>
              <Col md="2">
                <div className="recommend-book">
                  <img src={book1} />
                  <ButtonComponent
                    type="button"
                    name="GET THE BOOK"
                    size="md"
                    btnWidth="100%"
                  />
                </div>
              </Col>
              <Col md="2">
                <div className="recommend-book">
                  <img src={book2} />
                  <ButtonComponent
                    type="button"
                    name="GET THE BOOK"
                    size="md"
                    btnWidth="100%"
                  />
                </div>
              </Col>
              <Col md="2">
                <div className="recommend-book">
                  <img src={book3} />
                  <ButtonComponent
                    type="button"
                    name="GET THE BOOK"
                    size="md"
                    btnWidth="100%"
                  />
                </div>
              </Col>
              <Col md="2">
                <div className="recommend-book">
                  <img src={book4} />
                  <ButtonComponent
                    type="button"
                    name="GET THE BOOK"
                    size="md"
                    btnWidth="100%"
                  />
                </div>
              </Col>
              <Col md="2">
                <div className="recommend-book">
                  <img src={book5} />
                  <ButtonComponent
                    type="button"
                    name="GET THE BOOK"
                    size="md"
                    btnWidth="100%"
                  />
                </div>
              </Col>
            </Row>
          </div> */}

          {getInterviewByIDData?.interviewer_id !== 411 && <>
            <div className="mt-5">
              <h4 className="section-heading mb-3">{data?.feedback_title}</h4>
              <Row>
                <Col md="7">
                  <div className="feedback-interviewer-div">
                    <Row>
                      <Col className="text-center mt-3" md="4">
                        <FeedbackCircleProgress rating={4.0} />
                      </Col>
                      <Col md="8">
                        <Row>
                          <Col>
                            <LineProgress
                              icon={<AiOutlineDollar />}
                              name="Communication skills"
                              rating={
                                pastSessionFeedbackDetailsData
                                  ?.feedback_from_candidate?.quality || 0
                              }
                              imgUrl={quality}
                              displayType={"icon-vertical"}
                            />
                            <LineProgress
                              icon={<AiOutlineDollar />}
                              name="Soft Skills"
                              rating={
                                pastSessionFeedbackDetailsData
                                  ?.feedback_from_candidate?.soft_skills || 0
                              }
                              imgUrl={quality}
                              displayType={"icon-vertical"}
                            />
                            <LineProgress
                              name="Technical Skills"
                              rating={
                                pastSessionFeedbackDetailsData
                                  ?.feedback_from_candidate?.technical_skills || 0
                              }
                              imgUrl={group}
                              displayType={"icon-vertical"}
                            />
                          </Col>
                          <Col>
                            <LineProgress
                              name="Expectations meet"
                              rating={
                                pastSessionFeedbackDetailsData
                                  ?.feedback_from_candidate?.expectations_met || 0
                              }
                              imgUrl={group}
                              displayType={"icon-vertical"}
                            />
                          </Col>
                        </Row>
                      </Col>
                    </Row>
                  </div>
                </Col>
                <Col>
                  <div className="quote-div">
                    <FaQuoteLeft />
                    <p>
                      {pastSessionFeedbackDetailsData?.feedback_from_candidate
                        ?.optional || "No Comments"}
                    </p>
                  </div>
                </Col>
              </Row>
            </div>
          </>}
        </div>
      </>
      <Notes
        show={modalShow}
        dataContent={dataContent}
        onHide={() => setModalShow(false)}
      />
      <VideoPlayer
        show={videoModalShow}
        url={url}
        onHide={() => setVideoModalShow(false)}
      />
      {console.log("--------videoData----------", videoData)
      }
      <ResumeVideoPlayer
        show={aiVideoModalShow}
        videoData={videoData}
        setAIVideoModalShow={setAIVideoModalShow}
        onHide={() => setAIVideoModalShow(false)}
      />

      <ResumeVideoPlayer
        show={resumeVideoModalShow}
        videoData={videoData}
        setAIVideoModalShow={setResumeVideoModalShow}
        onHide={() => setResumeVideoModalShow(false)}
      />
      <MockVideoPlayer
        show={mockVideoModalShow}
        url={videoData}
        onHide={() => setMockVideoModalShow(false)}
      />

    </>
  );
};

export default Details;
