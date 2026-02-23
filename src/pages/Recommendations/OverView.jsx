import React, { useState } from "react";
import ReactApexChart from "react-apexcharts";
import { Col, Row } from "reactstrap";
import {
  CoinCounter,
  Dollar,
  DownLeftArrow,
  NoFeedback,
  NoRecommendations,
  Satisfied,
  Star,
  UpRightArrow,
} from "../../assets";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import {
  getOverallRecommendationSummaryApi,
  getSentimentApi,
} from "../../services/slices/recommendationSlice";
import { useSelector } from "react-redux";
import { firstCap } from "../../utils/utils";
import { ButtonComponent } from "../../components";
import { useNavigate } from "react-router-dom";

const OverView = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(getOverallRecommendationSummaryApi());
    dispatch(getSentimentApi());
  }, []);

  const { sentimentData, overallRecommendationSummaryData, loading } =
    useSelector((state) => state?.recommendation);

  const [keyArray, setKeyArray] = useState([]);
  const [valueArray, setValueArray] = useState([]);

  useEffect(() => {
    if (sentimentData?.length !== 0) {
      setKeyArray(Object.keys(sentimentData).map((a) => firstCap(a)));
      setValueArray(
        Object.values(sentimentData).map((a) => Number(a.toFixed(1)))
      );
    }
  }, [sentimentData]);

  const DashboardBox = ({ icon, point, name, box }) => (
    <div className={`${box} ps-3 pe-5 py-4`}>
      <div className="d-flex">
        <div className="icon text-center my-auto ms-2">
          <img src={icon} height={15} alt="" />
        </div>
        <div className="ms-3">
          <div className="box-points">{point}</div>
          <div className="box-name">{name}</div>
        </div>
      </div>
    </div>
  );

  const series = valueArray;

  const options = {
    chart: {
      width: 380,
      type: "pie",
    },
    labels: keyArray,
    responsive: [
      {
        breakpoint: 480,
        options: {
          chart: {
            width: 200,
            height: 500,
          },
          legend: {
            position: "bottom",
          },
        },
      },
    ],
  };

  console.log("-----sentimentData------", sentimentData);

  return (
    <div>
      <div className="pt-5 pb-3 px-3 d-flex justify-content-between">
        <h4 className="header-2">Overall Recommendations Summary</h4>
      </div>
      <div className="d-flex over-view px-3 flex-wrap gap-1 projects-overview-top-container align-items-end">
        <DashboardBox
          icon={DownLeftArrow}
          point={
            overallRecommendationSummaryData?.received_recommendation_count
          }
          name="Received"
          box="received"
        />
        <DashboardBox
          icon={UpRightArrow}
          point={overallRecommendationSummaryData?.given_recommendation_count}
          name="Given"
          box="given"
        />
        <DashboardBox
          icon={Satisfied}
          point={overallRecommendationSummaryData?.pending_recommendation_count}
          name="Your Request Pending"
          box="avg-feedback"
        />
        <DashboardBox
          icon={Star}
          point={overallRecommendationSummaryData?.total_count}
          name="Total"
          box="avg-rating"
        />
        {/* Connection Request Pending */}
        <div className="shadow-sm bg-white earn-box feedback-overview-madhuri-container">
          <div className="mx-2 mt-2 text">
            Give or receive 10 Recommendations & earn{" "}
            <img className="my-auto" src={Dollar} height={15} alt="" />{" "}
            <span className="coin-count">200</span>
          </div>
          <div className="d-flex justify-content-end align-items-end">
            <img className="ms-5 me-3" src={CoinCounter} height={90} alt="" />
          </div>
        </div>
      </div>

      {
        <Row className="px-3 mb-3">

          {Object.keys(sentimentData)?.length !== 0 && (
            <Col md="6" sm="12">
              <div className="pt-5 pb-3 px-3 d-flex justify-content-between">
                <h4 className="header-2">Overall Recommendations Statics</h4>
              </div>

              <div className="chart-bg d-flex justify-content-center align-content-center p-4">
                <ReactApexChart
                  options={options}
                  series={series}
                  type="pie"
                  height={500}
                  width={480}
                />
              </div>
            </Col>
          )}
          {Object.keys(sentimentData)?.length === 0 && (
            <>
              <div
                style={{ marginTop: "80px" }}
                className="d-flex flex-column justify-content-center align-items-center"
              >
                <img alt="" src={NoRecommendations} height={230} />
                <h6 className="my-4 no-feedback-text">
                  You do not have any Recommendation
                </h6>
                <ButtonComponent
                  className="ask-feedback"
                  name="ASK FOR RECOMMENDATION"
                  onClick={() => navigate("/recommendations/your/ask-recommendations")}
                />
              </div>
            </>
          )}
        </Row>
        //  <>
        //   <div style={{ marginTop: "80px" }} className="d-flex flex-column justify-content-center align-items-center">
        //     <img alt="" src={NoRecommendations} height={230} />
        //     <h6 className="my-4 no-feedback-text">You don't have any Recommendations Summary</h6>
        //   </div>
        // </>
      }
    </div>
  );
};

export default OverView;
