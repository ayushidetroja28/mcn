import moment from "moment";
import React, { useEffect, useState } from "react";
import { Button, Col, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { AskFeedbackGirl, CoinCounter, Dollar } from "../../../assets";
import badImage from "../../../assets/images/survey/bad-fotor-bg-remover-2023061511440.png";
import { InterviewCard, Loader, PageHeader } from "../../../components";
import LineProgress from "../../../components/LineProgress";
import { cancelInterviewerListAPI, performanceAPI, rejectInterviewerListAPI } from "../../../services/slices/sessionSlice";
import { getTokenForTaskApi } from "../../../services/slices/tokenSlice";
import NoData from "../../../components/NoData/NoData";
import "./cancelled.scss"
import PerformanceRatings from "../../../components/PerformanceRatings/PerformanceRatings";
import CustomPagination from "../../../components/Table/CustomTable";
import { useNavigate } from "react-router-dom";

const Cancelled = ({ data }) => {
  const dispatch = useDispatch();

  const [active, setActive] = useState(0);
  const [perPage, setPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);



  useEffect(() => {
    if (data?.api_main_route) {
      active === 0 && dispatch(
        cancelInterviewerListAPI({
          path: `${data?.api_main_route}?count=${perPage}&page=${1}&status=cancelled`,
        })
      );
      active === 1 && dispatch(
        rejectInterviewerListAPI({
          path: `${data?.api_main_route}?count=${perPage}&page=${1}&status=reject`,
        })
      )
    }
  }, [data, active]);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    active === 0 && dispatch(
      cancelInterviewerListAPI({
        path: `${data?.api_main_route}?count=${perPage}&page=${pageNumber}&status=cancelled`,
      })
    );
    active === 1 && dispatch(
      rejectInterviewerListAPI({
        path: `${data?.api_main_route}?count=${perPage}&page=${pageNumber}&status=reject`,
      })
    )
  };

  const { cancelInterviewerListData, cancelInterviewerListDataPagination, rejectInterviewerListData, rejectInterviewerListDataPagination, performanceData, loading } = useSelector(
    (state) => state.session
  );

  const [token, setToken] = useState(0);

  useEffect(() => {
    dispatch(getTokenForTaskApi({ task: data?.rate_path })).then((res) =>
      setToken(res?.data?.response?.token_credits || 0)
    );
  }, []);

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
  const navigate = useNavigate();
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

  return (
    <>
      <>
        {loading && <Loader />}


        <div className="cancelled-interview-container" style={{ marginBottom: "3rem" }}>
          <div md="9" className="cancelled-interview-upper-container">
            <div className="d-flex justify-content-between">
              <PageHeader title={data?.head} />
              {/* <Button onClick={() => navigate('/avatar_demo')}>avatar_demo</Button> */}
            </div>
            {/* <div className="btn-head upcoming-interview-btn-head"> */}
            <div className="">
              <div
                onClick={() => {
                  setActive(0);
                }}
                className={`cursor-pointer interview-tabs ${active === 0 ? "active" : ""
                  }`}
              >
                <span>Cancelled</span>
              </div>
              <div
                onClick={() => setActive(1)}
                className={`cursor-pointer interview-tabs ${active === 1 ? "active" : ""
                  }`}
              >
                <span>Rejected</span>
              </div>
            </div>
            {active === 0 && <>{data?.type === "interview" &&
              cancelInterviewerListData?.map((item) => (
                <InterviewCard
                  title={item?.subject}
                  subTitle={`${data?.by} - ${item?.interviewer_id === 411
                    ? "AI Interviewer"
                    : item?.interviewer_info?.designation || ""
                    }`}
                  subText={
                    moment(item?.interview_date).format("DD MMM YYYY") +
                    (item?.interview_time ? " at " + item?.interview_time : "")
                  }
                  coins={item?.token ? item?.token : 0}
                  status={item?.status}
                  reason={item?.reason_for_cancel || ""}
                />
              ))}
              {data?.type === "mentor" &&
                cancelInterviewerListData?.map((item) => (
                  <InterviewCard
                    title={item?.subject}
                    subTitle={`${data?.by} - ${item?.mentor_info?.designation || ""
                      }`}
                    subText={
                      moment(item?.mentoring_date).format("DD MMM YYYY") +
                      (item?.mentoring_time ? " at " + item?.mentoring_time : "")
                    }
                    coins={item?.token ? item?.token : 0}
                    status={item?.status}
                    reason={item?.reason_for_cancel || ""}
                  />
                ))}
              {data?.type === "coach" &&
                cancelInterviewerListData?.map((item) => (
                  <InterviewCard
                    title={item?.subject}
                    subTitle={`${data?.by} - ${item?.coach_info?.designation || ""
                      }`}
                    subText={
                      moment(item?.coaching_date).format("DD MMM YYYY") +
                      (item?.coaching_time ? " at " + item?.coaching_time : "")
                    }
                    coins={item?.token ? item?.token : 0}
                    status={item?.status}
                    reason={item?.reason_for_cancel || ""}
                  />
                ))}</>}
            {active === 1 && <>{data?.type === "interview" &&
              rejectInterviewerListData?.map((item) => (
                <InterviewCard
                  title={item?.subject}
                  subTitle={`${data?.by} - ${item?.interviewer_id === 411
                    ? "AI Interviewer"
                    : item?.interviewer_info?.designation || ""
                    }`}
                  subText={
                    moment(item?.interview_date).format("DD MMM YYYY") +
                    (item?.interview_time ? " at " + item?.interview_time : "")
                  }
                  coins={item?.token ? item?.token : 0}
                  status={item?.status}
                  reason={item?.reason_for_rejection || ""}
                />
              ))}
              {data?.type === "mentor" &&
                rejectInterviewerListData?.map((item) => (
                  <InterviewCard
                    title={item?.subject}
                    subTitle={`${data?.by} - ${item?.mentor_info?.designation || ""
                      }`}
                    subText={
                      moment(item?.mentoring_date).format("DD MMM YYYY") +
                      (item?.mentoring_time ? " at " + item?.mentoring_time : "")
                    }
                    coins={item?.token ? item?.token : 0}
                    status={item?.status}
                    reason={item?.reason_for_rejection || ""}
                  />
                ))}
              {data?.type === "coach" &&
                rejectInterviewerListData?.map((item) => (
                  <InterviewCard
                    title={item?.subject}
                    subTitle={`${data?.by} - ${item?.coach_info?.designation || ""
                      }`}
                    subText={
                      moment(item?.coaching_date).format("DD MMM YYYY") +
                      (item?.coaching_time ? " at " + item?.coaching_time : "")
                    }
                    coins={item?.token ? item?.token : 0}
                    status={item?.status}
                    reason={item?.reason_for_rejection || ""}
                  />
                ))}</>}
            {(cancelInterviewerListData?.length === 0 && active === 0) && (
              <NoData message={"You do not have any Cancelled Session"} />
            )}
            {(active === 1 && rejectInterviewerListData?.length === 0) && (
              <NoData message={"You do not have any Reject Session"} />
            )}
          </div>
          <div md="3">
            <PerformanceRatings
              header="Your Performance"
              subHeader={`Total ${data?.type === "interview" ? 'Interview' : data?.type === 'mentor' ? 'Mentor Session' : 'Coach Session'}`}
              type={`${data?.type === "interview" ? 'Interview' : data?.type === 'mentor' ? 'Mentor Session' : 'Coach Session'}`}
              subHeaderValue={data1}
              data={perdata}
              last5={last5}
            />
            <div className="card mt-3">
              <div className="upcoming d-flex">
                <div className="p-3">
                  <span>Get more then </span>
                  <span className="feedback-count">4.0</span> Rating in{" "}
                  {data?.session || "interview"} & earn{" "}
                  <img className="my-auto" src={Dollar} height={15} alt="" />{" "}
                  <span className="coin-count">{token}</span>
                </div>
                <img className="mt-2" src={CoinCounter} height={90} alt="" />
              </div>
            </div>
            <div className="ask-feedback-bottom-connection" >
              <div className="fixed-bottom">
                <div className="position-relative" style={{ marginBottom: "3rem" }}>
                  <div className="d-flex justify-content-end">
                    <img
                      className="me-3"
                      src={AskFeedbackGirl}
                      height={90}
                      alt=""
                    />
                  </div>
                  <div className="d-flex justify-content-end pb-2 pe-4 position-absolute pop-up">
                    <div className="rounded-2 shadow-sm bg-white d-flex flex-column">
                      <div className="d-flex justify-content-center">
                        <img
                          className="mt-2"
                          src={badImage}
                          width={20}
                          height={20}
                          alt=""
                        />
                      </div>
                      <div className="px-2 pb-4 pt-2 text-center">
                        {data?.cancel_msg || ""}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <CustomPagination
            totalCount={active === 0 ? cancelInterviewerListDataPagination?.total_records : rejectInterviewerListDataPagination?.total_records}
            pageNumber={currentPage}
            perPage={10}
            handlePageChange={handlePageChange}
          />

        </div>
      </>
      {/* <ProjectViewModal show={modalShow} onHide={() => setModalShow(false)}/> */}
    </>
  );
};

export default Cancelled;
