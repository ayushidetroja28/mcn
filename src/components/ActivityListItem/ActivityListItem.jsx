import testImage from "../../assets/images/survey/report@3x.png";
import assignmentImage from "../../assets/images/survey/assignment-white.png";
import coachingImage from "../../assets/images/survey/coaching-white.png";
import mentoringImage from "../../assets/images/survey/mentoring-white.png";
import interviewImage from "../../assets/images/survey/interview-white.png";
import trainingImage from "../../assets/images/survey/course-type.png";
import projectImage from "../../assets/images/survey/projects-white.png";
import "../ActivityCount/ActivityCount.css";
import "./ActivityListItem.css"

export default function ActivityListItem(props) {
  const getImage = () => {
    if (props.type === "test") {
      return testImage;
    }
    if (props.type === "assignment") {
      return assignmentImage;
    }
    if (props.type === "coaching") {
      return coachingImage;
    }
    if (props.type === "mentoring") {
      return mentoringImage;
    }
    if (props.type === "interview") {
      return interviewImage;
    }
    if (props.type === "trainings") {
      return trainingImage;
    }
    if (props.type === "projects") {
      return projectImage;
    }
  };

  return (
    <div
      className={`activity-count-container activity-list-item-container`}
      onClick={() => props.onClick()}
    >
      <div
        className={`activity-count-image-container activity-count-${props.type}-image activity-list-item-image-container`}
      >
        <img src={getImage()} alt="type" className="activity-count-image activity-list-item-image" />
      </div>
      <div className="activity-count-text-container">
        <h1 className="label-1">{props.title}</h1>
        <h1 className="text-tiny-normal activity-count-text">{props.date}</h1>
      </div>
    </div>
  );
}
