import React from "react";
import { Button } from "react-bootstrap";
import { AiFillDollarCircle } from "react-icons/ai";
import date from "../../assets/images/icons/date-start.png";
import "./CertificateCard.style.scss";

const CertificateCard = ({
  name,
  total_assigned_activity,
  total_completed_activity,
  enrollment_date,
  completion_date,
  status,
  coins,
  onClick,
  award_status,
  onClickAward,
  btn1,
  btn2,
}) => {
  let statusClass = "";
  let updateStatus = "";

  if (status === "inprogress" || status === "in_progress") {
    statusClass = "pending";
    updateStatus = "Inprogress";
  } else if (status === "completed") {
    statusClass = "completed";
    updateStatus = "Completed";
  } else if (status === "enrolled") {
    statusClass = "pending";
    updateStatus = "Enrolled";
  }

  return (
    <div className=" interview-card-div" style={{ maxWidth: "800px" }}>
      <div className="interview-card-text">
        <div className="int-top-div">
          <h2>{name}</h2>
          {updateStatus && (
            <div className={`interview-card-status ${statusClass}`}>
              {updateStatus}
            </div>
          )}
        </div>
        <div className="d-flex justify-content-between">
          <div className="d-flex gap-2">
            {enrollment_date && (
              <p className="subtext">
                <img src={date} />
                &nbsp;
                {enrollment_date}
              </p>
            )}
            {completion_date && <div>|</div>}
            {completion_date && (
              <p className="subtext">
                <img src={date} />
                &nbsp;
                {completion_date}
              </p>
            )}

          </div>
          <div style={{ width: "150px" }}>
            <div className="choose-test-performance-sub-marks-container">
              <div
                className={`choose-test-performance-filler-track choose-test-performance-filler-track-project`}
              >
                <div
                  id={`performance_value_${(total_completed_activity / total_assigned_activity) * 100}%`}
                  style={{ width: `${total_assigned_activity === 0 ? 0 : ((total_completed_activity / total_assigned_activity) * 100)}%` }}
                  className="choose-test-performance-filler"
                ></div>
              </div>
              <span>{total_completed_activity}</span>
            </div>

          </div>
        </div>
        <div className="coins-btns d-flex justify-content-between">
          <div>
            {(
              <div className="coins">
                <AiFillDollarCircle /> {coins}
              </div>
            )}
          </div>

          <div className="d-flex gap-1">
            {award_status && <Button className="interview-btn btn-sm" variant="outline-primary" onClick={onClickAward}>
              {btn2}
            </Button>}
            <Button className="interview-btn btn-sm" variant="outline-primary" onClick={onClick}>
              {btn1}
            </Button>
          </div>
        </div>


      </div>

    </div>
  );
};

export default CertificateCard;
