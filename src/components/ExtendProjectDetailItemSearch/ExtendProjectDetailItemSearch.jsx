import dateImage from "../../assets/images/survey/date-and-time@3x.png";
import dateImage2 from "../../assets/images/survey/calendar-dark.png";
import coin from "../../assets/images/icons/coin.png";
import { ButtonPrimary, ButtonPrimaryOutlined } from "../Buttons/Buttons";
import groupImage from "../../assets/images/survey/group-project.png";
import "./ExtendProjectDetailItemSearch.css";
import TooltipTop from "./TooltipTop";
import { Button } from "reactstrap";
import { getDate, getTime } from "../Survey/utilities/helpers";
import terrible from "../../assets/images/survey/terrible-fotor-bg-remover-2023061511734.png";
import bad from "../../assets/images/survey/bad-fotor-bg-remover-2023061511440.png";
import okay from "../../assets/images/survey/okay-fotor-bg-remover-2023061511722.png";
import good from "../../assets/images/survey/good-fotor-bg-remover-2023061511658.png";
import great from "../../assets/images/survey/great-fotor-bg-remover-2023061511710.png";

export default function ExtendProjectDetailItemSearch(props) {
  const getEmoji = (rating) => {
    if (rating < 0.5) return terrible;
    if (rating > 0.5 && rating <= 1.5) return bad;
    if (rating > 1.5 && rating <= 2.5) return okay;
    if (rating > 2.5 && rating <= 3.5) return good;
    if (rating > 3.5 && rating <= 5) return great;
  };

  return (
    <div className="project-extend-card-container">
      <div className="d-flex justify-content-between flex-column h-100">
        <div className="project-detail-item-top-container d-flex flex-column p-2">
          <div className="project-detail-header-container">
            <div className={`${props.feedback ? "project-detail-header-text-container" : ""}`}>
              <h1 className="header-3 project-detail-header-text" id={`title`}>
                {props.title}
              </h1>

            </div>
          </div>

          <div className="d-flex gap-2 mt-2">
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
            {!props.assignment && (
              <div className="project-detail-item-divider"></div>
            )}
            {!props.assignment && (
              <h1 className="text-3 project-detail-header-type" id={`type`}>{props.type}</h1>
            )}
          </div>
        </div>

        {/* coin and button */}
        <div>

        </div>
        <div className="project-detail-coin-button-container p-1">
          <div className="coin-duration-container">
            <div className="coin-container">
              <img src={coin} alt="" className="coin-image" />
              <h1 className="header-6 coin-image-text" id={`coin`}>{props.coins}</h1>
            </div>
          </div>
        </div>
        <ButtonPrimary
          id={`view_btn`}
          disabled={(props.complete === "Done" && props?.feedback_status === "feedback_pending")}
          backgroundColor="blue-blue"
          title="view"
          fullWidth
          onClick={props.onClick}
        />
      </div>
    </div>
  );
}
