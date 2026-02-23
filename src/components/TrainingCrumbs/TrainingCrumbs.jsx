import { useLocation, useNavigate } from "react-router-dom";
import leftArrow from "../../assets/images/survey/left-arrow-blue.png";
import { createPath } from "../Survey/utilities/helpers";

export default function TrainingCrumbs(props) {
  let path = useLocation();
  let navigate = useNavigate();
  return (
    <div className="training-crumbs-container">
      <div className="create-survey-layout-header-container view-your-response-layout-header-container">
        <div
          id={`${props.to}`}
          className="results-back-image-container"
          onClick={() => navigate(props.to)}
        >
          <img id="left_arrow" className="results-back-image" src={leftArrow} alt="back" />
        </div>
        {createPath(path, props.name, props.type)}
      </div>
    </div>
  );
}
