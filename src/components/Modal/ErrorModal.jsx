import React from "react";
import { Modal, ModalBody } from "reactstrap";
import ButtonComponent from "../Button/Button";

const ErrorModal = ({ modal, setModal, text }) => {
  return (
    <Modal
      isOpen={modal}
      toggle={() => {
        setModal(!modal);
      }}
      className="modal-dialog-centered modal-md confirmation-modal"
    >
      <ModalBody className="pb-3 px-sm-3 feedback-congo-modal give-feedback">
        <div className="text-start modal-description">{text}</div>

        <div className="mt-4 d-flex justify-content-end align-items-end">
          <ButtonComponent
            className="confirm-btn ms-2"
            name="OK"
            onClick={() => setModal(!modal)}
          />
        </div>
      </ModalBody>
    </Modal>
  );
};

export default ErrorModal;
