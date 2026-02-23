import moment from "moment";
import React, { useEffect } from "react";
import { Col, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { CoinCounter, Dollar } from "../../../assets";
import { InterviewCard, Loader, PageHeader } from "../../../components";
import LineProgress from "../../../components/LineProgress";
import { pastSessionAPI, performanceAPI, setFeedbackIndex } from "../../../services/slices/sessionSlice";
import { useState } from "react";
import { getTokenForTaskApi } from "../../../services/slices/tokenSlice";
import NoData from "../../../components/NoData/NoData";
import PerformanceRatings from "../../../components/PerformanceRatings/PerformanceRatings";
import CustomPagination from "../../../components/Table/CustomTable";

const Past = ({ data }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [perPage, setPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    if (data?.api_main_route) {
      dispatch(
        pastSessionAPI({
          path: `${data?.api_main_route}?count=${perPage}&page=${currentPage}&status=done`,
        })
      );
    }
  }, [data]);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    dispatch(pastSessionAPI({
      path: `${data?.api_main_route}?count=${perPage}&page=${pageNumber}&status=done`,
    })
    );
  };

  const { pastSessionData, loading, performanceData, pastSessionDataPagination } = useSelector((state) => state.session);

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
        <Row className="flex-wrap" style={{ marginBottom: "3rem" }}>
          <Col sm="7" lg="8">
            <PageHeader title={data?.head} />
            {data?.type === "interview" &&
              pastSessionData?.map((item, index) => (
                <InterviewCard
                  key={item?.id}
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
                  status={item?.feedback_status}
                  interviewType="past"
                  onClick={() => {
                    dispatch(setFeedbackIndex(index));
                    navigate(`${data?.path + "/" + item?.id}`);
                  }}
                />
              ))}
            {data?.type === "mentor" &&
              pastSessionData?.map((item) => (
                <InterviewCard
                  key={item?.id}
                  title={item?.subject}
                  subTitle={`Session by - ${item?.mentor_info?.designation || ""
                    }`}
                  subText={
                    moment(item?.mentoring_date).format("DD MMM YYYY") +
                    (item?.mentoring_time ? " at " + item?.mentoring_time : "")
                  }
                  coins={item?.token ? item?.token : 0}
                  status={item?.feedback_status}
                  interviewType="past"
                  onClick={() => navigate(`${data?.path + "/" + item?.id}`)}
                />
              ))}
            {data?.type === "coach" &&
              pastSessionData?.map((item) => (
                <InterviewCard
                  key={item?.id}
                  title={item?.subject}
                  subTitle={`Session by - ${item?.coach_info?.designation || ""
                    }`}
                  subText={
                    moment(item?.coaching_date).format("DD MMM YYYY") +
                    (item?.coaching_time ? " at " + item?.coaching_time : "")
                  }
                  coins={item?.token ? item?.token : 0}
                  status={item?.feedback_status}
                  interviewType="past"
                  onClick={() => navigate(`${data?.path + "/" + item?.id}`)}
                />
              ))}
            {pastSessionData?.length === 0 && (
              <NoData message={"You do not have any Past Session"} />
            )}
          </Col>

          <Col sm="5" lg="4">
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
          </Col>
        </Row>

        <div>
          <CustomPagination
            totalCount={pastSessionDataPagination?.total_records || 0}
            pageNumber={currentPage}
            perPage={perPage}
            handlePageChange={handlePageChange}
          />

        </div>
      </>
    </>
  );
};

export default Past;
