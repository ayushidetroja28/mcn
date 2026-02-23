import {
  ButtonPrimary,
  ButtonPrimaryOutlined,
} from "../../../components/Buttons/Buttons";
import "./NotificationModal.css";

export default function NotificationModal() {
  return (
    <div className="notification-modal-container">
      <div className="notification-modal-wrapper">
        <div className="notification-modal-header-container">
          <h1 className="header-3" id="notification-modal_header">Invitation for Group Project</h1>
        </div>
        <div className="notification-modal-description-container">
          <h1 className="text-medium-normal" id='notification-modal_desc'>
            You are invited by Amar Sawant for group Project
          </h1>
        </div>
        <div className="notification-modal-question-container">
          <h1 className="text-2" id='notification-modal_h1'>
            You want to join for this project with Amar?
          </h1>
        </div>
        <div className="notification-modal-button-container">
          <ButtonPrimaryOutlined backgroundColor="blue-blue" title="No" id='notification-modal-no-btn' />
          <ButtonPrimary backgroundColor="blue-blue" title="Yes" id='notification-modal-yes-btn' />
        </div>
      </div>
    </div>
  );
}
