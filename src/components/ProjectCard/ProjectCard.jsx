import rank from "../../assets/images/survey/course-rank-grey.png";
import calender from "../../assets/images/survey/calender-grey.png";
import settings from "../../assets/images/survey/settings-grey.png";
import coin from "../../assets/images/icons/coin.png";
import { ButtonPrimary, ButtonPrimaryOutlined } from "../Buttons/Buttons";
import { getDate } from "../Survey/utilities/helpers";
import "./ProjectCard.css";

export default function ProjectCard({
  assignment,
  name,
  type,
  level,
  date,
  skills,
  coins,
  onClick,
  completed,
  suggestion,
  buttonText,
  feedback,
}) {
  return (
    <div className="project-card-container">
      <div className="project-card-header-container">
        <h1 className="header-4 project-card-header-text" id={`h1_${name}`}>{name}</h1>
        <h1 className="text-very-tiny-bold project-card-sub-header-text" id={`h1_${type}`}>
          {type}
        </h1>
      </div>
      <div className="project-card-lower-container">
        <div className="project-card-attribute">
          <img src={rank} alt="rank" className="project-card-attribute-image" />
          <h1 id={`h1_${level}`} className="text-tiny-normal project-card-atrribute-text">
            {level}
          </h1>
        </div>
        <div className="project-card-attribute">
          <img
            id={`calender`}
            src={calender}
            alt="calender"
            className="project-card-attribute-image"
          />
          <h1 id={`date`} className="text-tiny-normal project-card-atrribute-text">
            {`${date ? getDate(date) : "-"}`}
          </h1>
        </div>
        <div className="project-card-attribute">
          <img
            id={`settings`}
            src={settings}
            alt="settings"
            className="project-card-attribute-image"
          />
          <h1 id={`skills`} className="text-tiny-normal project-card-atrribute-text">
            {skills?.map((skill, index) => {
              return `${skill.name ? skill.name : skill.skill}${skills.length - 1 > index ? ", " : ""
                }`;
            })}
          </h1>
        </div>
        {!feedback && (
          <div className="coin-duration-container project-card-coin-duration-container">
            <div className="coin-container">
              <img src={coin} alt="" className="coin-image" />
              <h1 className="header-6 coin-image-text" id={`coins_${coins}`}>{coins}</h1>
            </div>
            {
              <div className="project-card-status-container">
                <div
                  id={`status`}
                  className={`project-detail-completion-container text-very-tiny-bold ${completed === "Done"
                      ? ""
                      : "project-detail-completion-pending"
                    }`}
                >
                  {completed === "Done" ? "Done" : "Pending"}
                </div>
              </div>
            }
          </div>
        )}
        {!suggestion && !feedback && (
          <ButtonPrimary
            id={`btn_${assignment ? "VIEW ASSIGNMENT" : "VIEW PROJECT"}`}
            title={assignment ? "VIEW ASSIGNMENT" : "VIEW PROJECT"}
            backgroundColor="blue-blue"
            fullWidth
            onClick={onClick}
          />
        )}
        {suggestion && !feedback && !completed && (
          <ButtonPrimary
            id={`${buttonText}`}
            backgroundColor="blue-blue"
            title={buttonText}
            fullWidth
            onClick={onClick}
          />
        )}
        {suggestion && !feedback && completed && (
          <ButtonPrimaryOutlined
            id={`${buttonText}`}
            backgroundColor="blue-blue"
            title={buttonText}
            fullWidth
            onClick={onClick}
          />
        )}
        {feedback && (
          <ButtonPrimary
            id={`view`}
            title="view"
            backgroundColor="blue-blue"
            fullWidth
            onClick={() => { }}
          />
        )}
      </div>
    </div>
  );
}
