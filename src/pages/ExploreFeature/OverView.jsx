import React, { useEffect, useState } from "react";
import ReactApexChart from "react-apexcharts";
import { Col, Row } from "reactstrap";
import {
  CoinCounter,
  Dollar,
  DownLeftArrow,
  NoFeedback,
  Satisfied,
  Star,
  UpRightArrow,
} from "../../assets";
import { useDispatch, useSelector } from "react-redux";
import {
  getFeedbackSummaryApi,
  getOverallFeedbackSummaryApi,
  getTopSkillsApi,
} from "../../services/slices/feedbackSlice";
import { ButtonComponent } from "../../components";
import { useNavigate } from "react-router-dom";

const OverView = () => {
  const dispatch = useDispatch();
  const { overallFeedbackSummaryData, topSkillsData, getFeedbackSummaryData } = useSelector(
    (state) => state?.feedback
  );

  const [keyArray, setKeyArray] = useState([]);
  const [valueArray, setValueArray] = useState([]);
  const navigate = useNavigate();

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

  useEffect(() => {
    dispatch(getOverallFeedbackSummaryApi());
    dispatch(getTopSkillsApi());
    dispatch(getFeedbackSummaryApi());
  }, []);

  useEffect(() => {
    if (topSkillsData?.length > 0) {
      let key = [];
      let value = [];
      topSkillsData?.map((item) => {
        key.push(item?.candidate_requested_skill);
        value.push(item?.feedback_average);
      });
      setKeyArray(key);
      setValueArray(value);
    }
  }, [topSkillsData]);

  const series = [
    {
      name: "Series 1",
      data: [
        overallFeedbackSummaryData?.technically?.toFixed(1) || 0,
        overallFeedbackSummaryData?.graphically?.toFixed(1) || 0,
        overallFeedbackSummaryData?.Theoretically?.toFixed(1) || 0,
        overallFeedbackSummaryData?.Conceptually?.toFixed(1) || 0,
        overallFeedbackSummaryData?.Practically?.toFixed(1) || 0,
      ],
    },
  ];

  const options = {
    chart: {
      height: 350,
      type: "radar",
    },
    fill: {
      colors: "#fbeec0",
      opacity: 0.6,
    },
    stroke: {
      show: true,
      colors: ["#f4c92e"],
      width: 2,
      dashArray: 0,
    },
    xaxis: {
      categories: [
        "Technically",
        "Graphically",
        "Theoretically",
        "Conceptually",
        "Practically",
      ],
    },
    labels: {
      style: {
        colors: [],
        fontSize: "12px",
        fontWeight: 800,
        cssClass: "apexcharts-yaxis-label",
      },
    },
    responsive: [
      {
        breakpoint: 400,
        options: {
          chart: {
            width: 200,
          },
        },
      },
    ],
  };

  const series1 = [
    {
      name: "Series 1",
      data: valueArray,
    },
  ];

  const options1 = {
    xaxis: {
      floating: false,
      max: 5,
    },
    chart: {
      height: 350,
      type: "radar",
    },
    dataLabels: {
      enabled: true,
      style: {
        color: "#212121",
        fontSize: "12px",
        fontFamily: "Helvetica, Arial, sans-serif",
        fontWeight: "bold",
      },
    },
    plotOptions: {
      bar: {
        horizontal: true,
        borderRadius: 0,
        columnWidth: "30%",
        barHeight: "30%",
      },
    },
    fill: {
      colors: "#47d59f",
      opacity: 0.6,
    },
    xaxis: {
      categories: keyArray,
    },
    responsive: [
      {
        breakpoint: 400,
        options: {
          chart: {
            width: 200,
          },
        },
      },
    ],
  };

  return (
    <div>
      <div className="pt-5 pb-3 px-3 d-flex justify-content-between">
        <h4 className="header-2">Overall Feedback Summary</h4>
      </div>
      <div className="d-flex over-view px-3 flex-wrap gap-1 align-items-end overview-feedback-container">
        <DashboardBox
          icon={DownLeftArrow}
          point={getFeedbackSummaryData?.received || 0}
          name="Received"
          box="received"
        />
        <DashboardBox icon={UpRightArrow} point={getFeedbackSummaryData?.given || 0} name="Given" box="given" />
        {/* <DashboardBox
          icon={Satisfied}
          point="20"
          name="Average feedback"
          box="avg-feedback"
        /> */}
        <DashboardBox
          icon={Star}
          point={getFeedbackSummaryData?.[`avg-rating`] || 0}
          name="Average Rating"
          box="avg-rating"
        />
        <div className="shadow-sm bg-white earn-box feedback-overview-madhuri-container">
          <div className="mx-2 mt-2 text">
            Give or receive 10 Feedback & earn{" "}
            <img className="my-auto" src={Dollar} height={15} alt="" />{" "}
            <span className="coin-count">200</span>
          </div>
          <div className="d-flex justify-content-end align-items-end">
            <img className="ms-5 me-3" src={CoinCounter} height={90} alt="" />
          </div>
        </div>
      </div>

      {overallFeedbackSummaryData ? (
        <Row className="px-3 mb-3">
          <Col md="6" sm="12">
            <div className="pt-5 pb-3 px-3 d-flex justify-content-between">
              <h4 className="header-2">Overall Feedback Summary</h4>
            </div>
            <div className="chart-bg">
              <ReactApexChart
                options={options}
                series={series}
                type="radar"
                height={500}
              />
            </div>
          </Col>
          <Col md="6" sm="12">
            <div className="pt-5 pb-3 px-3 d-flex justify-content-between">
              <h4 className="header-2">Top Skills</h4>
            </div>
            <div className="chart-bg">
              <ReactApexChart
                options={options1}
                series={series1}
                type="bar"
                height={500}
              />
            </div>
          </Col>
        </Row>
      ) : (
        <>
          <div
            style={{ marginTop: "80px" }}
            className="d-flex flex-column justify-content-center align-items-center"
          >
            <img alt="" src={NoFeedback} height={230} />
            <h6 className="my-4 no-feedback-text">
              You don't have any Feedback Summary
            </h6>
            <ButtonComponent
              className="ask-feedback"
              name="ASK FOR FEEDBACK"
              onClick={() => navigate("/feedback/your/ask-feedback")}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default OverView;
