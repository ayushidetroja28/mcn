import dateImage from "../../assets/images/survey/date-and-time@3x.png";
import coin from "../../assets/images/icons/coin.png";
import { ButtonPrimary, ButtonPrimaryOutlined } from "../Buttons/Buttons";
import groupImage from "../../assets/images/survey/group-project.png";
import "../ProjectDetailItem/ProjectDetailItem.css";
import TooltipTop from "../ProjectDetailItem/TooltipTop";
import { Button } from "reactstrap";
import { getTime, getDate } from "../Survey/utilities/helpers";

export default function SuggestionListItem(props) {
  return (
    <div className="project-detail-item-container suggestion-list-item-container">
      <div className="project-detail-item-top-container">
        <div className="project-detail-header-container">
          <h1 className="header-3 project-detail-header-text">{props.title}</h1>
          <div className="project-detail-item-divider"></div>
          <h1 className="text-3 project-detail-header-type">
            Level {props.level}
          </h1>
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
                <p className="text-1d project-detail-group-project-tooltip">
                  With Sachin Kushwaha & Sangeeta Dhavare
                </p>
              </TooltipTop>
            </Button>
          )}
        </div>
        {!props.feedback && (
          <div
            className={`project-detail-completion-container text-very-tiny-bold ${
              props.complete ? "" : "project-detail-completion-pending"
            }`}
          >
            {props.complete ? "Completed" : "Pending"}
          </div>
        )}
      </div>
      {/* date */}
      {!props.feedback && (
        <div className="project-detail-date-container">
          <h1 className="text-3 project-detail-date-text">
            Suggested By - {props.suggestedBy}
          </h1>
        </div>
      )}
      {/* coin and button */}
      <div className="project-detail-coin-button-container">
        <div className="project-detail-date-container">
          <img
            src={dateImage}
            alt="date"
            className="project-detail-date-image"
          />
          <h1 className="text-2 project-detail-date-text">{`${getDate(
            props.date
          )} at ${getTime(props.date)}`}</h1>
        </div>
        {!props.feedback && (
          <div>
            {props.complete ? (
              <ButtonPrimaryOutlined
                backgroundColor="blue-blue"
                title={props.buttonText}
                onClick={props.onClick}
              />
            ) : (
              <ButtonPrimary
                backgroundColor="blue-blue"
                title={props.buttonText}
                onClick={props.onClick}
              />
            )}
          </div>
        )}
        {props.feedback && (
          <ButtonPrimary
            backgroundColor="blue-blue"
            title="view"
            onClick={props.onClick}
          />
        )}
      </div>
    </div>
  );
}
