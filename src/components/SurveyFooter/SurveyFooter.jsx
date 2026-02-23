import {
  ButtonSecondary,
  ButtonSecondaryOutlined,
} from "../../components/Buttons/Buttons";
import rightArrow from "../../assets/images/survey/right-arrow.png";
import rightArrowDisabled from "../../assets/images/survey/right-arrow-disabled.png";
import "./SurveyFooter.css";
import leftArrow from "../../assets/images/survey/left-arrow-blue.png";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setJobAbout } from "../../services/slices/jobSlice";

export default function SurveyFooter(props) {
  const navigate = useNavigate();
  const dispatch = useDispatch()
  return (
    <div className="survey-footer-container">
      <div className="survey-footer-lower-container">
        <div
          className={`survey-footer-button-container mb-3 ${props.goBack ? "survey-footer-button-container-with-back" : ""
            }`}
        >
          {props.goBack && (
            <ButtonSecondaryOutlined
              title="back"
              backgroundColor="blue-blue"
              backImage={leftArrow}
              onClick={() => {
                if (props.jobAbout) {
                  dispatch(setJobAbout(props.text))
                }
                navigate(props.backTo);
              }}
            />
          )}
          <ButtonSecondary
            title={props.title}
            backgroundColor="blue-blue"
            disabled={props.disabled}
            frontImage={
              props.hideArrow
                ? ""
                : props.disabled
                  ? rightArrowDisabled
                  : rightArrow
            }
            onClick={props.onClick}
          />
        </div>
      </div>
    </div>
  );
}
