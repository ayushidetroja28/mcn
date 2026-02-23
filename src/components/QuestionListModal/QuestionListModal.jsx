import QuestionList from "../QuestionList/QuestionList.react";
import "./QuestionListModal.css";
import { Modal, ModalBody } from "reactstrap";

export default function QuestionListModal({ modal, setModal }) {
  return (
    <div className="question-list-modal-container">
      <Modal
        isOpen={modal}
        toggle={() => {
            setModal(!modal);
        }}
        className="modal-dialog-centered modal-md confirmation-modal"
      >
        <ModalBody className="pb-3 px-sm-3 feedback-congo-modal give-feedback">
          <QuestionList modal/>
        </ModalBody>
      </Modal>
    </div>
  );
}
