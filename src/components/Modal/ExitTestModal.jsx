import React from "react";
import { Modal, ModalBody } from "reactstrap";
import ButtonComponent from "../Button/Button";
import { ButtonPrimary, ButtonPrimaryOutlined } from "../Buttons/Buttons";
import "./ProjectSignInModal.scss"

const ExitTestModal = ({ modal, setIsFullscreen, createTestResponse }) => {
  return (
    <div
      isOpen={modal}
      className="confirmation-modal exit-test-modal-main-wrapper"
    >
      <div className="feedback-congo-modal give-feedback exit-test-modal-main-container">
        <div className="take-test-confirmation-modal">
          <div className="take-test-confirmation-container take-test-fullscreen-modal-confirmation-container">
            <div className="take-test-modal-close-icon-container"></div>
            <div className="take-test-modal-text-container">
              <h1 className="header-2 take-test-modal-header" id='modal_header'>
                You cannot exit full screen and change browser tabs while taking
                the test, are you sure you want to exit and submit the test.
              </h1>
              <div className="share-form-button-container take-test-button-container take-test-fullscreen-modal-button-container">
                <div className="share-form-cancel-button-container">
                  <ButtonPrimaryOutlined
                    id='btn_no'
                    title="no"
                    backgroundColor="blue-blue"
                    onClick={() => {
                      setIsFullscreen(true);
                      document.body.requestFullscreen();
                    }}
                  />
                </div>
                <div className="share-form-share-button-container">
                  <ButtonPrimary
                    id='btn_yes'
                    title="yes, submit"
                    backgroundColor="blue-blue"
                    onClick={() => {
                      createTestResponse();
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExitTestModal;
