import React, { useState } from "react";
import { Modal, ModalBody } from "reactstrap";
import ButtonComponent from "../Button/Button";
import { ButtonPrimary } from "../Buttons/Buttons";
import "./ProjectSignInModal.scss";

const ProjectSigninModal = ({ modal, setModal, onDone }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  return (
    <Modal
      isOpen={modal}
      toggle={() => {
        setModal(!modal);
      }}
      className="modal-dialog-centered modal-md confirmation-modal project-sign-in-modal-main-container"
    >
      <ModalBody className="pb-3 px-sm-3 feedback-congo-modal give-feedback">
        <div className="project-sign-in-modal-container">
          <div className="project-sign-in-modal-wrapper">
            <h1 className="header-3 project-sign-in-modal-headers">Username</h1>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              type="text"
              className="project-sign-in-input"
            />
            <h1 className="header-3 project-sign-in-modal-headers project-sign-in-modal-headers-2">
              Set Password
            </h1>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="text"
              className="project-sign-in-input"
            />
          </div>
          <ButtonPrimary
            title="Done"
            backgroundColor="blue-blue"
            onClick={() => onDone(username, password)}
          />
        </div>
      </ModalBody>
    </Modal>
  );
};

export default ProjectSigninModal;
