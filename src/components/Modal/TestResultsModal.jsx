import React from "react";
import { Modal, ModalBody } from "reactstrap";
import ButtonComponent from "../Button/Button";

export default function TestResultModal({ header, modal, onClick, text }) {
  return (
    <Modal
      isOpen={modal}
      className="modal-dialog-centered modal-md confirmation-modal"
      id='modal_header'
    >
      <ModalBody id='modal_body' className="pb-3 px-sm-3 feedback-congo-modal give-feedback">
        {header ? <><div className="modal-name my-3 text-start">
          {header}
        </div></> : <></>}
        <div className="text-start modal-description">{text}</div>

        <div className="mt-4 d-flex justify-content-center align-items-center">
          <ButtonComponent
            id='btn_ok'
            className="confirm-btn ms-2"
            name="OK"
            onClick={() => onClick()}
          />
        </div>
      </ModalBody>
    </Modal>
  );
}
