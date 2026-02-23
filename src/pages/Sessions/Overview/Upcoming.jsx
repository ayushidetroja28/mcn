import moment from "moment";
import React, { useEffect, useState } from "react";
import { Button, Col, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { CoinCounter, Dollar } from "../../../assets";
import rightArrow from "../../../assets/images/survey/next-arrow.png";
import leftArrow from "../../../assets/images/survey/previous-arrow.png";
import {
  ButtonComponent,
  InterviewCard,
  PageHeader,
} from "../../../components";
import { ButtonPrimary } from "../../../components/Buttons/Buttons";
import NoData from "../../../components/NoData/NoData";
import PerformanceRatings from "../../../components/PerformanceRatings/PerformanceRatings";
import CustomPagination from "../../../components/Table/CustomTable";
import { allSessionAPI, cancelInterviewByCandidateAPI, clearInterviewByIDData, confirmSessionAPI, pendingSessionAPI, performanceAPI, upcomingSessionAPI } from "../../../services/slices/sessionSlice";
import { getTokenForTaskApi } from "../../../services/slices/tokenSlice";
import InterviewCancelConfirm from "./InterviewCancelConfirm";
import InterviewCancelReason from "./InterviewCancelReason";
import "./Upcoming.styles.scss";

const Upcoming = ({ data }) => {
  const navigate = useNavigate();
  const [modalShow, setModalShow] = useState(false);
  const [modalCancelReasonShow, setModalCancelReasonShow] = useState(false);
  const [cancelData, setCancelData] = useState();
  const [active, setActive] = useState(0);
  const [confirm, setConfirm] = useState(0);
  const [pending, setPending] = useState(0);
  const [all, setAll] = useState(0);
  const [perPage, setPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const handleOpenCanselReason = () => {
    setModalCancelReasonShow(true);
    setModalShow(false);
  };

  const { upcomingSessionData, upcomingSessionDataPagination, performanceData } = useSelector((state) => state.session);

  useEffect(() => {
    if (upcomingSessionData?.length > 0) {
      // let a = 0;
      // let b = 0;
      // let c = 0;
      // upcomingSessionData.map((item) => {
      //   if (item.status !== "accept" && item.status !== "pending_cep_approval") {
      //     c++;
      //   } else {
      //     if (item?.interview_type === "resume_evaluation") {
      //       c++;
      //     } else {
      //       if (item.status !== "pending_cep_approval") {
      //         c++;
      //       }
      //     }
      //   }
      //   if (item.status === "accept") {
      //     a++;
      //   }
      //   if (
      //     item.status === "reschedule" ||
      //     item.status === null ||
      //     item.status === "pending"
      //   ) {
      //     b++;
      //   }
      // });
      // setConfirm(a);
      // setPending(b);
      // setAll(c);
    }
  }, [upcomingSessionData]);

  const dispatch = useDispatch();

  const [token, setToken] = useState(0);

  useEffect(() => {
    dispatch(getTokenForTaskApi({ task: data?.rate_path })).then((res) =>
      setToken(res?.data?.response?.token_credits || 0)
    );
  }, []);

  useEffect(() => {
    if (data?.api_main_route) {
      dispatch(allSessionAPI({ path: `${data?.api_main_route}?page=1&count=${perPage}&status=accept,pending,reschedule` })).then((res) => {
        setAll(res?.data?.pagination?.total_records || 0)
      }
      )
      dispatch(confirmSessionAPI({ path: `${data?.api_main_route}?page=1&count=${perPage}&status=${"accept"}` })).then((res) => setConfirm(res?.data?.pagination?.total_records || 0)
      )
      dispatch(pendingSessionAPI({ path: `${data?.api_main_route}?page=1&count=${perPage}&status=${"pending,reschedule"}` })).then((res) => setPending(res?.data?.pagination?.total_records || 0))
    }
  }, [data])

  useEffect(() => {
    if (data?.api_main_route) {
      let status = '';
      if (active === 0) {
        status = 'accept,pending,reschedule';
      } else if (active === 1) {
        status = 'accept';
      } else if (active === 2) {
        status = 'pending,reschedule';
      }
      dispatch(upcomingSessionAPI({ path: `${data?.api_main_route}?page=1&count=${perPage}&status=${status}` }))
      setCurrentPage(1);
    }
  }, [data, active])

  const handlePageChange = (pageNumber) => {
    let status = '';
    setCurrentPage(pageNumber);
    if (active === 0) {
      status = '';
    } else if (active === 1) {
      status = 'accept';
    } else if (active === 2) {
      status = 'pending,reschedule';
    }
    dispatch(upcomingSessionAPI({ path: `${data?.api_main_route}?page=${pageNumber}&count=${perPage}&status=${status}` }))
  };

  const startResumeInterview = (id) => {
    navigate("/resume_interview/instruction/" + id);
  }

  useEffect(() => {
    dispatch(performanceAPI({ module_name: data?.type }))
  }, [data])

  const [perdata, setData] = useState([
    {
      name: "Avg. Rating",
      value: 4,
    },
    {
      name: "Highest Rating",
      value: 3.2,
    },
    {
      name: "Lowest Rating",
      value: 3.6,
    },
  ]);
  const [data1, setData1] = useState("");

  const [last5, setLast5] = useState([1, 2, 3, 4, 5]);

  useEffect(() => {
    if (performanceData) {
      setData((p) => {
        let tmp = JSON.parse(JSON.stringify(p));
        tmp[0].value = performanceData?.avg_rating;
        tmp[1].value = performanceData?.highest_rating;
        tmp[2].value = performanceData?.lowest_rating;
        return tmp;
      });
      setData1(performanceData?.total);
      setLast5(performanceData?.last_five_ratings);
    }
  }, [performanceData]);

  const clickOnYES = (rejectReason) => {
    cancelData.reason_for_cancel = rejectReason;
    dispatch(cancelInterviewByCandidateAPI({ path: data?.api_main_route, data: cancelData })).then((res) => {
      if (res?.data?.statusCode === 200) {
        setModalCancelReasonShow(false);
        setActive(0);
        let status = '';
        if (active === 0) {
          status = 'accept,pending,reschedule';
        } else if (active === 1) {
          status = 'accept';
        } else if (active === 2) {
          status = 'pending,reschedule';
        }
        dispatch(upcomingSessionAPI({ path: `${data?.api_main_route}?page=1&count=${perPage}&status=${status}` }))
        dispatch(allSessionAPI({ path: `${data?.api_main_route}?page=1&count=${perPage}&status=accept,pending,reschedule` })).then((res) => {
          setAll(res?.data?.pagination?.total_records || 0)
        }
        )
        dispatch(confirmSessionAPI({ path: `${data?.api_main_route}?page=1&count=${perPage}&status=${"accept"}` })).then((res) => setConfirm(res?.data?.pagination?.total_records || 0)
        )
        dispatch(pendingSessionAPI({ path: `${data?.api_main_route}?page=1&count=${perPage}&status=${"pending,reschedule"}` })).then((res) => setPending(res?.data?.pagination?.total_records || 0))

      }
    });
  }

  return (
    <>
      <>
        <div className="upcoming-main-container">
          <div className="d-flex justify-content-between flex-wrap align-items-end upcoming-header-wrapper">
            <PageHeader className="upcoming-int" title={data?.head || ""} />
            <ButtonComponent
              type="button"
              name={data?.head_btn_name || ""}
              // className="my-4 ms-4"
              onClick={() => {
                dispatch(clearInterviewByIDData());
                navigate(data?.path);
              }}
            />
          </div>
          <div className="btn-head upcoming-interview-btn-head">
            <div
              onClick={() => {
                setActive(0);
              }}
              className={`cursor-pointer interview-tabs ${active === 0 ? "active" : ""
                }`}
            >
              <span>All ({all || 0})</span>
            </div>
            <div
              onClick={() => setActive(1)}
              className={`cursor-pointer interview-tabs ${active === 1 ? "active" : ""
                }`}
            >
              <span>Confirmed ({confirm || 0})</span>
            </div>
            <div
              onClick={() => setActive(2)}
              className={`cursor-pointer interview-tabs ${active === 2 ? "active" : ""
                }`}
            >
              <span>Pending ({pending || 0})</span>
            </div>
          </div>

          <div className="requested-surveys-navigate-container past-projects-navigate-container">
            <img
              src={leftArrow}
              alt="arrow"
              className="rquested-survey-left-arrow requested-survey-arrow"
              onClick={() =>
                setActive((p) => {
                  if (p === 0) {
                    return 2;
                  }
                  if (p === 1) {
                    return 0;
                  }
                  if (p === 2) {
                    return 1;
                  }
                })
              }
            />
            {active === 0 ? (
              <ButtonPrimary
                rounded
                backgroundColor="blue-blue"
                title={`all (${all ?? 0})`}
              />
            ) : active === 1 ? (
              <ButtonPrimary
                rounded
                backgroundColor="blue-blue"
                title={`Confirmed (${confirm ?? 0})`}
              />
            ) : (
              <ButtonPrimary
                rounded
                backgroundColor="blue-blue"
                title={`Pending (${pending ?? 0})`}
              />
            )}
            <img
              src={rightArrow}
              alt="arrow"
              className="rquested-survey-right-arrow requested-survey-arrow"
              onClick={() =>
                setActive((p) => {
                  if (p === 0) {
                    return 1;
                  }
                  if (p === 1) {
                    return 2;
                  }
                  if (p === 2) {
                    return 0;
                  }
                })
              }
            />
          </div>
          <Row>
            <Col md="8">
              <div>
                {data?.type === "interview" &&
                  upcomingSessionData?.map((item) =>
                    active === 0 ? (
                      (item.status !== "accept" && item.status !== "pending_cep_approval") ? (
                        <InterviewCard
                          title={item?.subject}
                          subTitle={`${data?.by} - ${item?.interviewer_id === 411
                            ? "AI Interviewer"
                            : item?.interviewer_info?.designation || ""
                            }`}
                          subText={
                            moment(item?.interview_date).format("DD MMM YYYY") +
                            (item?.interview_time
                              ? " at " + item?.interview_time
                              : "")
                          }
                          coins={item?.token ? item?.token : 0}
                          status={item?.status}
                          btn1="RESCHEDULE"
                          btn2={item?.cep_plan_id ? '' : data?.cancel_session}
                          onClickBtn1={() =>
                            navigate(`/interview/schedule?id=${item?.id}`)
                          }
                          onClick={() => {
                            setCancelData({
                              id: item?.id,
                              status: "cancelled",
                              interviewer_id: item?.interviewer_id,
                            });
                            setModalShow(true);
                          }}
                        />
                      ) : (
                        item?.interview_type === "resume_evaluation" ?
                          <InterviewCard
                            interviewType={item?.interview_type}
                            title={item?.subject}
                            subTitle={`${data?.by} - ${item?.interviewer_id === 411
                              ? "AI Interviewer"
                              : item?.interviewer_info?.designation || ""
                              }`}
                            subText={
                              moment(item?.interview_date).format("DD MMM YYYY") +
                              (item?.interview_time
                                ? " at " + item?.interview_time
                                : "")
                            }
                            coins={item?.token ? item?.token : 0}
                            status={item?.status}
                            btn1="START RESUME INTERVIEW"
                            onClickBtn1={() =>
                              startResumeInterview(item?.id)
                            }
                          /> :
                          (item.status !== "pending_cep_approval" && (item?.interview_type === 'ai_interview' ? <InterviewCard
                            title={item?.subject}
                            subTitle={`AI Interviewer`}
                            subText={
                              moment(item?.interview_date).format("DD MMM YYYY") +
                              (item?.interview_time
                                ? " at " + item?.interview_time
                                : "")
                            }
                            coins={item?.token ? item?.token : 0}
                            status={item?.status}
                            btn1="START INTERVIEW"
                            onClickBtn1={() => navigate(`/interview/start-ai/${item?.id}`)}
                          /> : <InterviewCard
                            title={item?.subject}
                            subTitle={`${data?.by} - ${item?.interviewer_info?.designation || ""}`}
                            subText={
                              moment(item?.interview_date).format("DD MMM YYYY") +
                              (item?.interview_time
                                ? " at " + item?.interview_time
                                : "")
                            }
                            coins={item?.token ? item?.token : 0}
                            status={item?.status}
                            btn1="START INTERVIEW"
                            onClickBtn1={() => navigate(`${data?.start_route}/${item?.id}`)}
                            btn2="RESCHEDULE"
                            btn3={item?.cep_plan_id ? '' : data?.cancel_session}
                            onClickBtn3={() => {
                              setCancelData({
                                id: item?.id,
                                status: "cancelled",
                                interviewer_id: item?.interviewer_id,
                              });
                              setModalShow(true);
                            }}
                            onClick={() => { navigate(`/interview/schedule?id=${item?.id}`) }}
                          />))
                      )
                    ) : active === 1 && item.status === "accept" ? (
                      item?.interview_type === "resume_evaluation" ?
                        <InterviewCard
                          interviewType={item?.interview_type}
                          title={item?.subject}
                          subTitle={`${data?.by} - ${item?.interviewer_id === 411
                            ? "AI Interviewer"
                            : item?.interviewer_info?.designation || ""
                            }`}
                          subText={
                            moment(item?.interview_date).format("DD MMM YYYY") +
                            (item?.interview_time
                              ? " at " + item?.interview_time
                              : "")
                          }
                          coins={item?.token ? item?.token : 0}
                          status={item?.status}
                          btn1="START RESUME INTERVIEW"
                          onClickBtn1={() =>
                            startResumeInterview(item?.id)
                          }
                        /> : (item?.interview_type === 'ai_interview' ? <InterviewCard
                          title={item?.subject}
                          subTitle={`AI Interviewer`}
                          subText={
                            moment(item?.interview_date).format("DD MMM YYYY") +
                            (item?.interview_time
                              ? " at " + item?.interview_time
                              : "")
                          }
                          coins={item?.token ? item?.token : 0}
                          status={item?.status}
                          btn1="START INTERVIEW"
                          onClickBtn1={() => navigate(`/interview/start-ai/${item?.id}`)}
                        /> : <InterviewCard
                          title={item?.subject}
                          subTitle={`${data?.by} - ${item?.interviewer_info?.designation || ""}`}
                          subText={
                            moment(item?.interview_date).format("DD MMM YYYY") +
                            (item?.interview_time
                              ? " at " + item?.interview_time
                              : "")
                          }
                          coins={item?.token ? item?.token : 0}
                          status={item?.status}
                          btn1="START INTERVIEW"
                          onClickBtn1={() => navigate(`${data?.start_route}/${item?.id}`)}
                          btn2="RESCHEDULE"
                          btn3={item?.cep_plan_id ? '' : data?.cancel_session}
                          onClickBtn3={() => {
                            setCancelData({
                              id: item?.id,
                              status: "cancelled",
                              interviewer_id: item?.interviewer_id,
                            });
                            setModalShow(true);
                          }}
                          onClick={() => { navigate(`/interview/schedule?id=${item?.id}`) }}
                        />)
                    ) : active === 2 &&
                      (item.status === "reschedule" ||
                        item.status === "pending" ||
                        item.status === null) ? (
                      <InterviewCard
                        title={item?.subject}
                        subTitle={`${data?.by} - ${item?.interviewer_id === 411
                          ? "AI Interviewer"
                          : item?.interviewer_info?.designation || ""
                          }`}
                        subText={
                          moment(item?.interview_date).format("DD MMM YYYY") +
                          (item?.interview_time
                            ? " at " + item?.interview_time
                            : "")
                        }
                        coins={item?.token ? item?.token : 0}
                        status={item?.status}
                        btn1="RESCHEDULE"
                        onClickBtn1={() =>
                          navigate(`/interview/schedule?id=${item?.id}`)
                        }
                        btn2={item?.cep_plan_id ? '' : data?.cancel_session}
                        onClick={() => {
                          setCancelData({
                            id: item?.id,
                            status: "cancelled",
                            interviewer_id: item?.interviewer_id,
                          });
                          setModalShow(true);
                        }}
                      />
                    ) : (
                      <div></div>
                    )
                  )}
                {data?.type === "mentor" &&
                  upcomingSessionData?.map((item) =>
                    active === 0 ? (
                      (item.status !== "accept" && item.status !== "pending_cep_approval") ? (
                        <InterviewCard
                          title={item?.subject}
                          subTitle={`${data?.by} - ${item?.mentor_info?.designation || ""
                            }`}
                          subText={
                            moment(item?.mentoring_date).format("DD MMM YYYY") +
                            (item?.mentoring_time
                              ? " at " + item?.mentoring_time
                              : "")
                          }
                          coins={item?.token ? item?.token : 0}
                          status={item?.status}
                          btn1="RESCHEDULE"
                          onClickBtn1={() =>
                            navigate(`/mentor/schedule?id=${item?.id}`)
                          }
                          btn2={item?.cep_plan_id ? '' : data?.cancel_session}
                          onClick={() => {
                            setCancelData({
                              id: item?.id,
                              status: "cancelled",
                              mentor_id: item?.mentor_id,
                            });
                            setModalShow(true);
                          }}
                        />
                      ) : (
                        (item.status !== "pending_cep_approval" && <InterviewCard
                          title={item?.subject}
                          subTitle={`${data?.by} - ${item?.mentor_info?.designation || ""
                            }`}
                          subText={
                            moment(item?.mentoring_date).format("DD MMM YYYY") +
                            (item?.mentoring_time
                              ? " at " + item?.mentoring_time
                              : "")
                          }
                          coins={item?.token ? item?.token : 0}
                          status={item?.status}
                          btn1="START SESSION"
                          onClickBtn1={() => navigate(`${data?.start_route}/${item?.id}`)}
                          btn2="RESCHEDULE"
                          btn3={item?.cep_plan_id ? '' : data?.cancel_session}
                          onClickBtn3={() => {
                            setCancelData({
                              id: item?.id,
                              status: "cancelled",
                              mentor_id: item?.mentor_id,
                            });
                            setModalShow(true);
                          }}
                          onClick={() => { navigate(`/mentor/schedule?id=${item?.id}`) }}
                        />)
                      )
                    ) : active === 1 && item.status === "accept" ? (
                      <InterviewCard
                        title={item?.subject}
                        subTitle={`${data?.by} - ${item?.mentor_info?.designation || ""
                          }`}
                        subText={
                          moment(item?.mentoring_date).format("DD MMM YYYY") +
                          (item?.mentoring_time
                            ? " at " + item?.mentoring_time
                            : "")
                        }
                        coins={item?.token ? item?.token : 0}
                        status={item?.status}
                        btn1="START SESSION"
                        onClickBtn1={() =>
                          navigate(`${data?.start_route}/${item?.id}`)
                        }
                        btn2="RESCHEDULE"
                        btn3={item?.cep_plan_id ? '' : data?.cancel_session}
                        onClickBtn3={() => {
                          setCancelData({
                            id: item?.id,
                            status: "cancelled",
                            mentor_id: item?.mentor_id,
                          });
                          setModalShow(true);
                        }}
                        onClick={() => { navigate(`/mentor/schedule?id=${item?.id}`) }}
                      />
                    ) : active === 2 &&
                      (item.status === "reschedule" ||
                        item.status === null ||
                        item.status === "pending") ? (
                      <InterviewCard
                        title={item?.subject}
                        subTitle={`${data?.by} - ${item?.mentor_info?.designation || ""
                          }`}
                        subText={
                          moment(item?.mentoring_date).format("DD MMM YYYY") +
                          (item?.mentoring_time
                            ? " at " + item?.mentoring_time
                            : "")
                        }
                        coins={item?.token ? item?.token : 0}
                        status={item?.status}
                        btn1="RESCHEDULE"
                        onClickBtn1={() =>
                          navigate(`/mentor/schedule?id=${item?.id}`)
                        }
                        btn2={item?.cep_plan_id ? '' : data?.cancel_session}
                        onClick={() => {
                          setCancelData({
                            id: item?.id,
                            status: "cancelled",
                            mentor_id: item?.mentor_id,
                          });
                          setModalShow(true);
                        }}
                      />
                    ) : (
                      <div></div>
                    )
                  )}
                {data?.type === "coach" &&
                  upcomingSessionData?.map((item) =>
                    active === 0 ? (
                      (item.status !== "accept" && item.status !== "pending_cep_approval") ? (
                        <InterviewCard
                          title={item?.subject}
                          subTitle={`${data?.by} - ${item?.coach_info?.designation || ""
                            }`}
                          subText={
                            moment(item?.coaching_date).format("DD MMM YYYY") +
                            (item?.coaching_time
                              ? " at " + item?.coaching_time
                              : "")
                          }
                          coins={item?.token ? item?.token : 0}
                          status={item?.status}
                          btn1="RESCHEDULE"
                          onClickBtn1={() =>
                            navigate(`/coach/schedule?id=${item?.id}`)
                          }
                          btn2={item?.cep_plan_id ? '' : data?.cancel_session}
                          onClick={() => {
                            setCancelData({
                              id: item?.id,
                              status: "cancelled",
                              coach_id: item?.coach_id,
                            });
                            setModalShow(true);
                          }}
                        />
                      ) : (
                        (item.status !== "pending_cep_approval" && <InterviewCard
                          title={item?.subject}
                          subTitle={`${data?.by} - ${item?.coach_info?.designation || ""
                            }`}
                          subText={
                            moment(item?.coaching_date).format("DD MMM YYYY") +
                            (item?.coaching_time
                              ? " at " + item?.coaching_time
                              : "")
                          }
                          coins={item?.token ? item?.token : 0}
                          status={item?.status}
                          btn1="START SESSION"
                          onClickBtn1={() =>
                            navigate(`${data?.start_route}/${item?.id}`)
                          }
                          btn2="RESCHEDULE"
                          btn3={item?.cep_plan_id ? '' : data?.cancel_session}
                          onClickBtn3={() => {
                            setCancelData({
                              id: item?.id,
                              status: "cancelled",
                              coach_id: item?.coach_id,
                            });
                            setModalShow(true);
                          }}
                          onClick={() => { navigate(`/coach/schedule?id=${item?.id}`) }}
                        />)
                      )
                    ) : active === 1 && item.status === "accept" ? (
                      <InterviewCard
                        title={item?.subject}
                        subTitle={`${data?.by} - ${item?.coach_info?.designation || ""
                          }`}
                        subText={
                          moment(item?.coaching_date).format("DD MMM YYYY") +
                          (item?.coaching_time
                            ? " at " + item?.coaching_time
                            : "")
                        }
                        coins={item?.token ? item?.token : 0}
                        status={item?.status}
                        btn1="START SESSION"
                        onClickBtn1={() =>
                          navigate(`${data?.start_route}/${item?.id}`)
                        }
                        btn2="RESCHEDULE"
                        btn3={item?.cep_plan_id ? '' : data?.cancel_session}
                        onClickBtn3={() => {
                          setCancelData({
                            id: item?.id,
                            status: "cancelled",
                            coach_id: item?.coach_id,
                          });
                          setModalShow(true);
                        }}
                        onClick={() => { navigate(`/coach/schedule?id=${item?.id}`) }}
                      />
                    ) : active === 2 &&
                      (item.status === "reschedule" ||
                        item.status === "pending" ||
                        item.status === null) ? (
                      <InterviewCard
                        title={item?.subject}
                        subTitle={`${data?.by} - ${item?.coach_info?.designation || ""
                          }`}
                        subText={
                          moment(item?.coaching_date).format("DD MMM YYYY") +
                          (item?.coaching_time
                            ? " at " + item?.coaching_time
                            : "")
                        }
                        coins={item?.token ? item?.token : 0}
                        status={item?.status}
                        btn1="RESCHEDULE"
                        onClickBtn1={() =>
                          navigate(`/coach/schedule?id=${item?.id}`)
                        }
                        btn2={item?.cep_plan_id ? '' : data?.cancel_session}
                        onClick={() => {
                          setCancelData({
                            id: item?.id,
                            status: "cancelled",
                            coach_id: item?.coach_id,
                          });
                          setModalShow(true);
                        }}
                      />
                    ) : (
                      <div></div>
                    )
                  )}
                {active === 0 && all === 0 ? (
                  <NoData message={"You do not have any Session"} />
                ) : active === 1 && confirm === 0 ? (
                  <NoData message={"You do not have any Confirm Session"} />
                ) : active === 2 && pending === 0 ? (
                  <NoData message={"You do not have any Pending Session"} />
                ) : (
                  ""
                )}
              </div>
            </Col>

            <Col md="4">
              <PerformanceRatings
                header="Your Performance"
                subHeader={`Total ${data?.type === "interview" ? 'Interview' : data?.type === 'mentor' ? 'Mentor Session' : 'Coach Session'}`}
                type={`${data?.type === "interview" ? 'Interview' : data?.type === 'mentor' ? 'Mentor Session' : 'Coach Session'}`}
                subHeaderValue={data1}
                data={perdata}
                last5={last5}
              />
              <div className="d-flex justify-content-end pe-4 "></div>
              <div className="card mt-3">
                <div className="upcoming d-flex">
                  <div className="p-3">
                    <span>Get more then </span>
                    <span className="feedback-count">4.0</span> Rating in{" "}
                    {data?.session || "interview"}& earn{" "}
                    <img className="my-auto" src={Dollar} height={15} alt="" />{" "}
                    <span className="coin-count">{token}</span>
                  </div>
                  <img className="mt-2" src={CoinCounter} height={90} alt="" />
                </div>
              </div>
              <div className="card mt-3">
                <div className="achive-goal d-flex">
                  <div className="p-3 d-flex flex-column">
                    <div className="head">Achieve Goal</div>
                    <div className="sub my-2">
                      {data?.achive_goal_text || ""}
                    </div>
                    <Button
                      className="interview-btn btn-sm"
                      variant="outline-primary"
                    >
                      LEARN MORE
                    </Button>
                  </div>
                  {/* <img className="mt-5" src={group132} height={90} alt="" /> */}
                </div>
              </div>
            </Col>
          </Row>
          {/* <Row className="">
            <div className="mt-5">
              <div className="recommended-interview">
                {data?.recommended_head || ""}
              </div>
              <div className="rec-row">
                <div className="row upcomming-interview-recommendation-container">
                  <InterviewerCard
                    title="Product Designer"
                    rating={4.5}
                    companyName={"Adobe Design"}
                    experience="5+ years"
                    coins={200}
                    btn_name={data?.recommended_btn_name}
                    onClick={() => setModalShow(false)}
                  />
                  <InterviewerCard
                    title="Sr. UI/UX Designer"
                    rating={4.0}
                    companyName={"Facebook"}
                    experience="2+ years"
                    coins={200}
                    btn_name={data?.recommended_btn_name}
                    onClick={() => setModalShow(true)}
                  />
                  <InterviewerCard
                    title="UX Designer"
                    rating={4.0}
                    companyName={"Dribble"}
                    experience="2+ years"
                    coins={200}
                    btn_name={data?.recommended_btn_name}
                    onClick={() => setModalShow(true)}
                  />
                </div>
              </div>
            </div>
          </Row> */}
        </div>
        <div>
          <CustomPagination
            totalCount={upcomingSessionDataPagination?.total_records || 0}
            pageNumber={currentPage}
            perPage={perPage}
            handlePageChange={handlePageChange}
          />

        </div>
      </>

      <InterviewCancelConfirm
        data={data}
        show={modalShow}
        onHide={() => setModalShow(false)}
        handleOpenCanselReason={handleOpenCanselReason}
      />

      <InterviewCancelReason
        data={data}
        cancelData={cancelData}
        show={modalCancelReasonShow}
        onHide={() => setModalCancelReasonShow(false)}
        clickOnYES={() => clickOnYES()}
      />
    </>
  );
};

export default Upcoming;
