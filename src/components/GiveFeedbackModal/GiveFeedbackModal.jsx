import closeImage from "../../assets/images/survey/close@3x.png";
import { ButtonPrimary } from "../Buttons/Buttons";
import "./GiveFeedbackModal.css";

export default function GiveFeedbackModal() {
  return (
    <div className="give-feedback-modal-container">
      <div className="give-feedback-modal-sub-wrapper">
        <div className="give-feedback-header-container">
          <h1 className="header-3 give-feedback-header">Give Feedback</h1>
          <img
            src={closeImage}
            alt="close"
            className="give-feedback-close-icon"
          />
        </div>
        <div className="give-feedback-body-container">
          <h1 className="text-1 give-feedback-modal-upper-text">
            Congratulations on completing the Adobe Photoshop CC- Advanced
            Training Course
          </h1>
          <h1 className="text-1 give-feedback-modal-lower-text">We would love to hear from you.</h1>
        </div>
        <div className="give-feedback-button-container">
          <ButtonPrimary title="GIVE FEEDBACK" backgroundColor="blue-blue" />
        </div>
      </div>
    </div>
  );
}
