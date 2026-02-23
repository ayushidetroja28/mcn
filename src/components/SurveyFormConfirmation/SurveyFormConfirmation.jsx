import "./SurveyFormConfirmation.css";
import emoji from "../../assets/images/emoji.png";
import { Modal, ModalBody } from 'reactstrap';

export default function SurveyFormConfirmation(props) {
  return (
    <Modal
      isOpen={props.modal}
      // toggle={() => {
      //   setModal(!modal);
      // }}
      id='modal_header'
      className="modal-dialog-centered modal-md confirmation-modal"
    >
      <ModalBody id='modal_body' className="pb-3 px-sm-3 feedback-congo-modal give-feedback">
        <div className="share-confirmation-modal-container">
          <div className="share-confirmation-modal-wrapper">
            <img
              id='modal_emoji'
              className="share-confirmation-modal-emoji-image"
              src={emoji}
              alt="emoji"
            />
            <div className="share-confirmation-modal-header-container">
              <h2 id={`h2_${props.header}`} className="header-3 share-confirmation-modal-header">
                {props.header}
              </h2>
            </div>
            <div className="share-confirmation-modal-description">
              <p id={`p_${props.text}`} className="text-medium-normal">{props.text}</p>
            </div>
            <div className="share-confirmation-modal-button-container">
              <button
                id='btn_ok'
                className="share-confirmation-button header-4"
                onClick={() => {
                  props.onClick(false);
                  props.redirect();
                }}
              >
                OK!
              </button>
            </div>
          </div>
        </div>
      </ModalBody>
    </Modal>
  );
}
