import EditQuestionList from "../EditQuestionList/EditQuestionList";
import { Modal, ModalBody } from "reactstrap";

export default function EditQuestionListModal({
  modal,
  setModal,
  form,
  removeQuestion,
  editQuestion,
}) {
  return (
    <div className="edit-question-list-modal-container question-list-modal-container">
      <Modal
        isOpen={modal}
        toggle={() => {
          setModal(!modal);
        }}
        className="modal-dialog-centered modal-md confirmation-modal"
      >
        <ModalBody className="pb-3 px-sm-3 feedback-congo-modal give-feedback">
          <EditQuestionList modal form={form} removeQuestion={removeQuestion} editQuestion={editQuestion} />
        </ModalBody>
      </Modal>
    </div>
  );
}
