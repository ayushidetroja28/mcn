import React from "react";
import { Button, Tooltip } from "react-bootstrap";
import { AiFillDollarCircle } from "react-icons/ai";
import date from "../../assets/images/icons/date-start.png";
import "./ActivityCard.style.scss";
import { Lock } from "react-feather";

const ActivityCard = ({
  title,
  subText,
  status,
  subTitle,
  imgUrl,
  coins,
  btnDisabled,
  passing_status,
  btn1,
  btn2,
  btn3,
  onClick,
  onClickBtn1,
  onClickBtn3,
  interviewType,
  reason,
  onClickSubText,
  knowYour,
}) => {
  let statusClass = "";
  let updateStatus = "";

  if (status === "reschedule" || status === null || status === "pending") {
    statusClass = "pending";
    updateStatus = "Confirmation Pending";
  } else if (status === "Ongoing") {
    statusClass = "pending";
    updateStatus = "Ongoing";
  } else if (status === "Assign") {
    statusClass = "pending";
    updateStatus = "Assign";
  } else if (status === "test_accept") {
    statusClass = "pending";
    updateStatus = "Pending";
  } else if (status === "cancelled") {
    statusClass = "cancelled";
    updateStatus = "Cancelled";
  } else if (status === "reject") {
    statusClass = "cancelled";
    updateStatus = "Reject";
  } else if (status === "accept") {
    statusClass = "completed";
    updateStatus = "Confirmed";
  } else if (status === "feedback_pending") {
    statusClass = "pending";
    updateStatus = "Feedback Pending";
  } else if (status === "feedback_done" || status === "done" || status === "Done") {
    statusClass = "completed";
    updateStatus = "Completed";
  }

  const renderTooltip = (props) => (
    <Tooltip id="button-tooltip" {...props}>
      Report Issue!
    </Tooltip>
  );

  return (
    <div className=" interview-card-div">
      <div className="interview-card-text">
        <div className="int-top-div">
          <h2>{title}</h2>
          <div className="interview-by"> | &nbsp;{subTitle}</div>
          {updateStatus && (
            <div className={`interview-card-status ${statusClass}`}>
              {updateStatus}
            </div>
          )}
        </div>

        {subText && (
          <p className="subtext">
            <img src={date} />
            &nbsp;
            {subText}{onClickSubText && <span className="text-primary cursor-pointer" onClick={onClickSubText}> | {knowYour}</span>}
          </p>
        )}



      </div>

      <div className="coins-btns flex-wrap">
        <div>
          {(
            <div className="coins">
              <AiFillDollarCircle /> {coins}
            </div>
          )}
        </div>
        {reason && <div className="d-flex mb-1"><div className="interview-by">Reason: </div><div className="interview-by ms-1">{reason || "-"}</div></div>}
        {(interviewType === "past" && status === "feedback_done") && (
          <Button
            className="interview-btn btn-sm"
            variant="outline-primary"
            onClick={onClick}
          >
            VIEW
          </Button>
        )}
        {(!btnDisabled && passing_status === "fail") && <>
          <span className="my-auto text-danger">{"You did not pass the current activity.  You cannot proceed to the next steps."}</span>
        </>}
        {/* {interviewType === "resume_evaluation" && (
          <Button
            className="interview-btn btn-sm"
            variant="outline-primary"
            onClick={onClick}
          >
            VIEW
          </Button>
        )} */}

        {btn1 && (
          <div className="int-btn-group d-flex gap-1 ">
            {<>

              <Button className="interview-btn btn-sm" variant="outline-primary" onClick={onClickBtn1} disabled={btnDisabled}>
                {btnDisabled && <Lock size={16} className="me-1" />}<span className="my-auto">{btn1}</span>
              </Button>
            </>}
            {btn2 && <Button
              className="interview-btn btn-sm"
              variant="outline-primary"
              onClick={onClick}
            >
              {btn2}
            </Button>}
            {btn3 && <Button
              className="interview-btn btn-sm"
              variant="outline-primary"
              onClick={onClickBtn3}
            >
              {btn3}
            </Button>}
          </div>
        )}
      </div>
    </div>
  );
};

export default ActivityCard;
