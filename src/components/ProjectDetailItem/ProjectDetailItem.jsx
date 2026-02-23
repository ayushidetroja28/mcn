import dateImage from "../../assets/images/survey/date-and-time@3x.png";
import dateImage2 from "../../assets/images/survey/calendar-dark.png";
import coin from "../../assets/images/icons/coin.png";
import { ButtonPrimaryOutlined } from "../Buttons/Buttons";
import groupImage from "../../assets/images/survey/group-project.png";
import "./ProjectDetailItem.css";
import TooltipTop from "./TooltipTop";
import { Button } from "reactstrap";
import { getDate, getTime } from "../Survey/utilities/helpers";
import terrible from "../../assets/images/survey/terrible-fotor-bg-remover-2023061511734.png";
import bad from "../../assets/images/survey/bad-fotor-bg-remover-2023061511440.png";
import okay from "../../assets/images/survey/okay-fotor-bg-remover-2023061511722.png";
import good from "../../assets/images/survey/good-fotor-bg-remover-2023061511658.png";
import great from "../../assets/images/survey/great-fotor-bg-remover-2023061511710.png";

export default function ProjectDetailItem(props) {
  const getEmoji = (rating) => {
    if (rating < 0.5) return terrible;
    if (rating > 0.5 && rating <= 1.5) return bad;
    if (rating > 1.5 && rating <= 2.5) return okay;
    if (rating > 2.5 && rating <= 3.5) return good;
    if (rating > 3.5 && rating <= 5) return good;
  };

  return (
    <div className="project-detail-item-container">
      <div className="project-detail-item-top-container gap-3">
        <div className="project-detail-header-container">
          <div className={`${props.feedback ? "project-detail-header-text-container" : ""}`}>
            <h1 className="header-3 project-detail-header-text" id={`title`}>
              {props.title}
            </h1>
            {props.feedback && (
              <div className="text-2 project-detail-summary-tooltip-container" id={`feedback_summary`}>
                {props.feedback.summary}
              </div>
            )}
          </div>
          {!props.assignment && (
            <div className="project-detail-item-divider d-flex gap-2 mb-auto"></div>
          )}
          {!props.assignment && (
            <h1 className="text-3 project-detail-header-type d-flex gap-2 mb-auto mt-1" id={`type`}>{props.type}</h1>
          )}

          {props.assigned && (
            <Button
              outline
              color="success"
              id="outlineTooltip"
              className="shadow-none project-detail-group-project-button"
            >
              <img
                src={groupImage}
                alt="group"
                className="project-detail-group-project-image"
              />
              <TooltipTop placement={"top"} target="outlineTooltip">
                <p id={`with_id`} className="text-1d project-detail-group-project-tooltip">
                  With Sachin Kushwaha & Sangeeta Dhavare
                </p>
              </TooltipTop>
            </Button>
          )}
        </div>
        <div id={`feedaback_status ms-2`}
          className={`project-detail-completion-container text-very-tiny-bold ${(props.complete === "Done" && props?.feedback_status === "feedback_done") ? "" : "project-detail-completion-pending"
            }`}
        >
          {props.complete === "Pending" ? props.complete : props.complete === "Ongoing" ? props.complete : props.complete === "Done" && (props?.feedback_status === "feedback_pending" ? "Evaluating" : props?.feedback_status === "feedback_done" && "Done")}
        </div>
      </div>
      {/* date */}
      {props.feedback && (
        <div className="project-detail-date-container">
          <div className="text-2 project-detail-date-text" id={`fedback_Score`}>
            Score: {props?.feedback?.score || 0}, Rating:{" "}{props?.feedback?.rating || 0}
            {/* <img
              src={getEmoji(props.feedback.rating)}
              alt="emoji"
              className="project-detail-rating-image"
            /> */}
          </div>
        </div>
      )}
      <div className="d-flex">
        {props.submit_date ? <div id={`submit_date`} className="project-detail-date-container">
          <img src={dateImage2} alt="date" className="project-detail-date-image" />
          <h1 id={`h1_submit_date`} className="text-2 project-detail-date-text">{`${getDate(
            props.submit_date
          )}`}</h1>
        </div> : (props.date && <div id={`date`} className="project-detail-date-container">
          <img src={dateImage} alt="date" className="project-detail-date-image" />
          <h1 id={`h1_date`} className="text-2 project-detail-date-text">{`${props.date ? getDate(
            props.date
          ) : "-"}`}</h1>
        </div>)}

      </div>
      {/* coin and button */}
      <div className="project-detail-coin-button-container">
        <div className="coin-duration-container">
          <div className="coin-container">
            <img src={coin} alt="" className="coin-image" />
            <h1 className="header-6 coin-image-text" id={`coin`}>{props.coins}</h1>
          </div>
        </div>
        <ButtonPrimaryOutlined
          id={`view_btn`}
          disabled={(props.complete === "Done" && props?.feedback_status === "feedback_pending") || props?.btnDisabled}
          backgroundColor="blue-blue"
          title="view"
          onClick={props.onClick}
        />
      </div>
    </div>
  );
}
