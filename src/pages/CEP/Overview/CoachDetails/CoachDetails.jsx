import avatar from "../../../../assets/images/avatar1.jpg";
import buildingImage from "../../../../assets/images/survey/building@3x.png";
import settingsImage from "../../../../assets/images/survey/settings-1-copy@3x.png";
import dateImage from "../../../../assets/images/survey/shape-copy-14@3x.png";
import "./CoachDetails.css";

export default function CoachDetails(props) {
  return (
    <div className="coach-details-container">
      <h1 className="header-1a">Coach Details</h1>
      <div className="coach-details-card-container">
        <div className="take-survey-upper-container coach-details-card-upper-container">
          <div>
            <div className="sidebar-header-container">
              <div className="take-survey-user-details-container">
                <img
                  className="take-survey-user-image"
                  src={props.details[0]?.profile_photo}
                  alt="avatar"
                />
                <h1 className="header-4 take-survey-user-details-username">
                  {props.details[0].first_name} {props.details[0].last_name}
                </h1>
                <p className="text-3 take-survey-user-details-designation">
                  {props.details[0].designation}
                </p>
              </div>
              <div className="take-survey-layout-divider"></div>
            </div>
          </div>
          <div className="take-survey-layout-user-additional-details-container coach-details-layout-user-additional-details-container">
            <div className="take-survey-layout-user-company-details">
              <div className="take-survey-layout-image-container">
                <img
                  className="take-survey-company-image"
                  src={buildingImage}
                  alt=""
                />
              </div>
              <div className="take-survey-company-wrapper">
                <p className="text-very-tiny-bold take-survey-company-text">
                  Company
                </p>
                <p className="header-6 take-survey-company-name">
                  {props.details?.[0]?.current_comapny || "Techknowledge.io"}
                </p>
              </div>
            </div>
            <div className="take-survey-layout-user-company-details">
              <div className="take-survey-layout-image-container">
                <img
                  className="take-survey-company-image"
                  src={dateImage}
                  alt=""
                />
              </div>
              <div className="take-survey-company-wrapper">
                <p className="text-very-tiny-bold take-survey-company-text">
                  Work Experience
                </p>
                <p className="header-6 take-survey-company-name">
                  {props.details?.[0]?.relevant_experience || 0} years
                </p>
              </div>
            </div>
            <div className="take-survey-layout-user-company-details">
              <div className="take-survey-layout-image-container">
                <img
                  className="take-survey-company-image"
                  src={settingsImage}
                  alt=""
                />
              </div>
              <div className="take-survey-company-wrapper">
                <p className="text-very-tiny-bold take-survey-company-text">
                  Skills
                </p>
                <div className="take-survey-skills-container">
                  {props.details?.[0].skills?.map((skill, index) => {
                    return (
                      <div
                        className="take-survey-skill-wrapper text-3"
                        key={index}
                      >
                        {skill?.name}
                      </div>
                    );
                  })}
                </div>
                <div className="take-survey-company-wrapper">
                  <p className="text-very-tiny-bold take-survey-company-text coach-details-no-of-coaching-sessions">
                    No. of coaching sessions taken
                  </p>
                  <p className="header-6 take-survey-company-name">
                    {props.details?.[0]?.no_of_coaching_sessions || 0}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
